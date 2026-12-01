package app.controlremoto;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentValues;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Insets;
import android.hardware.biometrics.BiometricManager;
import android.hardware.biometrics.BiometricPrompt;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.provider.MediaStore;
import android.text.InputType;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import com.google.zxing.integration.android.IntentIntegrator;
import com.google.zxing.integration.android.IntentResult;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.InputStream;
import java.io.OutputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.HttpURLConnection;
import java.net.InetAddress;
import java.net.URL;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Muestra la página del agente de la PC en pantalla completa.
 * Guarda varias PCs, lee el enlace de un QR, mantiene la pantalla encendida
 * y, si el celular tiene huella o PIN, pide desbloquear al abrir.
 */
public class MainActivity extends Activity {
    private static final int PEDIR_ARCHIVO = 7001;
    private static final int FONDO = 0xFF0F1115;
    private static final Pattern URL_EN_TEXTO = Pattern.compile("https?://\\S+");

    private SharedPreferences prefs;
    private FrameLayout raiz;
    private WebView web;
    private ScrollView panelAjustes;
    private LinearLayout ajustes;
    private LinearLayout listaPcs;
    private TextView aviso;
    private ValueCallback<Uri[]> esperaArchivo;
    private String enlace = "";
    private boolean conectado = false;
    private boolean desbloqueado = false;
    private String enlacePendiente;

    @Override
    protected void onCreate(Bundle guardado) {
        super.onCreate(guardado);
        prefs = getSharedPreferences("control", MODE_PRIVATE);
        raiz = new FrameLayout(this);
        raiz.setBackgroundColor(FONDO);
        setContentView(raiz);
        crearWeb();
        crearAjustes();

        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            raiz.setOnApplyWindowInsetsListener((v, insets) -> {
                Insets b = insets.getInsets(WindowInsets.Type.systemBars()
                        | WindowInsets.Type.ime() | WindowInsets.Type.displayCutout());
                v.setPadding(b.left, b.top, b.right, b.bottom);
                return WindowInsets.CONSUMED;
            });
        }

        enlacePendiente = enlaceCompartido(getIntent());
        pedirDesbloqueo();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        String compartido = enlaceCompartido(intent);
        if (compartido != null) {
            if (desbloqueado) {
                usar(compartido);
            } else {
                enlacePendiente = compartido;
            }
        }
    }

    private String enlaceCompartido(Intent intent) {
        if (intent == null || !Intent.ACTION_SEND.equals(intent.getAction())) {
            return null;
        }
        return intent.getStringExtra(Intent.EXTRA_TEXT);
    }

    // ---------- desbloqueo con huella o PIN ----------

    /** True si el celular puede pedir huella o PIN (hay con qué autenticar). */
    private boolean puedeAutenticar() {
        BiometricManager bm = getSystemService(BiometricManager.class);
        if (bm == null) {
            return false;
        }
        if (Build.VERSION.SDK_INT >= 30) {
            int tipos = BiometricManager.Authenticators.BIOMETRIC_WEAK
                    | BiometricManager.Authenticators.DEVICE_CREDENTIAL;
            return bm.canAuthenticate(tipos) == BiometricManager.BIOMETRIC_SUCCESS;
        }
        return bm.canAuthenticate() == BiometricManager.BIOMETRIC_SUCCESS;
    }

    private void pedirDesbloqueo() {
        boolean activo = prefs.getBoolean("bloqueo", true);
        if (!activo || !puedeAutenticar()) {
            trasDesbloqueo();
            return;
        }
        BiometricPrompt.Builder b = new BiometricPrompt.Builder(this)
                .setTitle("Control remoto")
                .setDescription("Desbloqueá para manejar tu PC");
        if (Build.VERSION.SDK_INT >= 30) {
            b.setAllowedAuthenticators(BiometricManager.Authenticators.BIOMETRIC_WEAK
                    | BiometricManager.Authenticators.DEVICE_CREDENTIAL);
        } else {
            b.setDeviceCredentialAllowed(true);
        }
        b.build().authenticate(new CancellationSignal(), getMainExecutor(),
                new BiometricPrompt.AuthenticationCallback() {
                    @Override
                    public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult r) {
                        trasDesbloqueo();
                    }

                    @Override
                    public void onAuthenticationError(int code, CharSequence msg) {
                        // Cancelado o demasiados intentos: no se entra.
                        finish();
                    }
                });
    }

    private void trasDesbloqueo() {
        desbloqueado = true;
        if (enlacePendiente != null) {
            String e = enlacePendiente;
            enlacePendiente = null;
            usar(e);
            return;
        }
        enlace = pcActual();
        if (!enlace.isEmpty()) {
            conectar();
        } else {
            mostrarAjustes(null);
        }
    }

    // ---------- lista de PCs guardadas ----------

    private JSONArray pcs() {
        try {
            return new JSONArray(prefs.getString("pcs", "[]"));
        } catch (Exception e) {
            return new JSONArray();
        }
    }

    private void guardarPcs(JSONArray lista) {
        prefs.edit().putString("pcs", lista.toString()).apply();
    }

    private String pcActual() {
        JSONArray lista = pcs();
        int i = prefs.getInt("ultima", 0);
        if (i < 0 || i >= lista.length()) {
            i = 0;
        }
        return lista.length() > 0 ? lista.optJSONObject(i).optString("enlace", "") : "";
    }

    /** Agrega o actualiza una PC por su enlace (misma clave base = misma PC) y la deja activa. */
    private void recordarPc(String url, String nombre) {
        JSONArray lista = pcs();
        Uri u = Uri.parse(url);
        int encontrada = -1;
        for (int i = 0; i < lista.length(); i++) {
            Uri v = Uri.parse(lista.optJSONObject(i).optString("enlace"));
            if (v.getHost() != null && v.getHost().equals(u.getHost()) && v.getPort() == u.getPort()) {
                encontrada = i;
                break;
            }
        }
        try {
            JSONObject pc = encontrada >= 0 ? lista.getJSONObject(encontrada) : new JSONObject();
            pc.put("enlace", url);
            if (nombre != null && !nombre.trim().isEmpty()) {
                pc.put("nombre", nombre.trim());
            } else if (!pc.has("nombre")) {
                pc.put("nombre", u.getHost() == null ? "PC" : u.getHost());
            }
            if (encontrada < 0) {
                lista.put(pc);
                encontrada = lista.length() - 1;
            }
            guardarPcs(lista);
            prefs.edit().putInt("ultima", encontrada).apply();
        } catch (Exception ignorado) {
        }
    }

    // ---------- página ----------

    private void crearWeb() {
        web = new WebView(this);
        web.setBackgroundColor(FONDO);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(new Puente(), "ControlRemotoApp");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest pedido) {
                Uri destino = pedido.getUrl();
                Uri base = Uri.parse(enlace);
                boolean mismoSitio = destino.getHost() != null
                        && destino.getHost().equals(base.getHost())
                        && destino.getPort() == base.getPort();
                if (mismoSitio) {
                    return false;
                }
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, destino));
                } catch (Exception ignorado) {
                }
                return true;
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest pedido, WebResourceError error) {
                if (pedido.isForMainFrame() && conectado) {
                    mostrarAjustes("No se pudo conectar con la PC. Verificá que el agente esté abierto"
                            + " y, si usás Tailscale, que esté conectado en este celular.");
                }
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> respuesta, FileChooserParams p) {
                if (esperaArchivo != null) {
                    esperaArchivo.onReceiveValue(null);
                }
                esperaArchivo = respuesta;
                Intent elegir = new Intent(Intent.ACTION_GET_CONTENT);
                elegir.addCategory(Intent.CATEGORY_OPENABLE);
                elegir.setType("*/*");
                elegir.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try {
                    startActivityForResult(Intent.createChooser(elegir, "Elegir archivos"), PEDIR_ARCHIVO);
                } catch (Exception e) {
                    esperaArchivo = null;
                    return false;
                }
                return true;
            }
        });
        raiz.addView(web, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    }

    private void conectar() {
        conectado = true;
        panelAjustes.setVisibility(View.GONE);
        web.setVisibility(View.VISIBLE);
        web.loadUrl(enlace);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        pantallaCompleta(true);
        final String url = enlace;
        new Thread(() -> traerInfo(url)).start();  // guarda la MAC para Wake-on-LAN
    }

    /** Pide a la PC su MAC y la guarda junto a esa PC, para poder encenderla después. */
    private void traerInfo(String origen) {
        try {
            Uri base = Uri.parse(origen);
            URL u = new URL(base.getScheme() + "://" + base.getEncodedAuthority() + "/info");
            HttpURLConnection con = (HttpURLConnection) u.openConnection();
            con.setRequestProperty("X-Clave", base.getFragment());
            con.setConnectTimeout(8000);
            con.setReadTimeout(8000);
            if (con.getResponseCode() != 200) {
                return;
            }
            StringBuilder sb = new StringBuilder();
            try (InputStream in = con.getInputStream()) {
                byte[] buf = new byte[4096];
                int n;
                while ((n = in.read(buf)) > 0) {
                    sb.append(new String(buf, 0, n, "UTF-8"));
                }
            }
            JSONObject info = new JSONObject(sb.toString());
            String mac = info.optString("mac", null);
            if (mac != null && !mac.isEmpty() && !mac.equals("null")) {
                guardarMac(origen, mac);
            }
        } catch (Exception ignorado) {
        }
    }

    private void guardarMac(String url, String mac) {
        Uri u = Uri.parse(url);
        JSONArray lista = pcs();
        for (int i = 0; i < lista.length(); i++) {
            JSONObject pc = lista.optJSONObject(i);
            Uri v = Uri.parse(pc.optString("enlace"));
            if (v.getHost() != null && v.getHost().equals(u.getHost()) && v.getPort() == u.getPort()) {
                try {
                    pc.put("mac", mac);
                    guardarPcs(lista);
                } catch (Exception ignorado) {
                }
                return;
            }
        }
    }

    /** Enciende una PC con Wake-on-LAN (solo en la misma red WiFi). */
    private void encender(String mac, String nombre) {
        Toast.makeText(this, "Enviando señal de encendido a " + nombre + "…", Toast.LENGTH_SHORT).show();
        new Thread(() -> {
            boolean ok = enviarWol(mac);
            runOnUiThread(() -> Toast.makeText(this, ok
                    ? "Señal enviada. La PC tarda unos segundos en encender."
                    : "No se pudo enviar la señal.", Toast.LENGTH_LONG).show());
        }).start();
    }

    private boolean enviarWol(String mac) {
        try {
            String[] partes = mac.split("[:-]");
            if (partes.length != 6) {
                return false;
            }
            byte[] destino = new byte[6];
            for (int i = 0; i < 6; i++) {
                destino[i] = (byte) Integer.parseInt(partes[i], 16);
            }
            byte[] paquete = new byte[102];  // 6 bytes 0xFF + 16 veces la MAC
            for (int i = 0; i < 6; i++) {
                paquete[i] = (byte) 0xff;
            }
            for (int i = 6; i < 102; i += 6) {
                System.arraycopy(destino, 0, paquete, i, 6);
            }
            try (DatagramSocket socket = new DatagramSocket()) {
                socket.setBroadcast(true);
                for (int puerto : new int[]{9, 7}) {
                    socket.send(new DatagramPacket(paquete, paquete.length,
                            InetAddress.getByName("255.255.255.255"), puerto));
                }
            }
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    private void usar(String texto) {
        usar(texto, false);
    }

    /**
     * Valida y guarda un enlace y se conecta. Con preguntarNombre, si la PC es
     * nueva, pide un nombre primero (solo al escanear o pegar a mano).
     */
    private void usar(String texto, boolean preguntarNombre) {
        Matcher m = URL_EN_TEXTO.matcher(texto == null ? "" : texto.trim());
        if (!m.find() || !m.group().contains("#")) {
            mostrarAjustes("Ese no parece el enlace de la PC. Tiene que empezar con http y terminar"
                    + " con la clave después del signo #.");
            return;
        }
        final String url = m.group();
        if (!preguntarNombre || yaExiste(url)) {
            recordarPc(url, null);
            enlace = url;
            conectar();
            return;
        }
        final EditText campoNombre = new EditText(this);
        campoNombre.setHint("Nombre (por ejemplo: Oficina)");
        campoNombre.setSingleLine(true);
        new AlertDialog.Builder(this)
                .setTitle("Nombre de esta PC")
                .setView(campoNombre)
                .setPositiveButton("Guardar", (d, w) -> {
                    recordarPc(url, campoNombre.getText().toString());
                    enlace = url;
                    conectar();
                })
                .setNegativeButton("Cancelar", null)
                .show();
    }

    private boolean yaExiste(String url) {
        Uri u = Uri.parse(url);
        JSONArray lista = pcs();
        for (int i = 0; i < lista.length(); i++) {
            Uri v = Uri.parse(lista.optJSONObject(i).optString("enlace"));
            if (v.getHost() != null && v.getHost().equals(u.getHost()) && v.getPort() == u.getPort()) {
                return true;
            }
        }
        return false;
    }

    // ---------- pantalla de ajustes ----------

    private int dp(int valor) {
        return Math.round(valor * getResources().getDisplayMetrics().density);
    }

    private Button boton(String texto, View.OnClickListener accion) {
        Button b = new Button(this);
        b.setText(texto);
        b.setAllCaps(false);
        b.setOnClickListener(accion);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(10);
        b.setLayoutParams(lp);
        return b;
    }

    private void crearAjustes() {
        ajustes = new LinearLayout(this);
        ajustes.setOrientation(LinearLayout.VERTICAL);
        ajustes.setPadding(dp(24), dp(24), dp(24), dp(24));
        ajustes.setBackgroundColor(FONDO);

        TextView titulo = new TextView(this);
        titulo.setText("Control remoto");
        titulo.setTextSize(24);
        titulo.setTextColor(0xFFE8EAF0);
        ajustes.addView(titulo);

        aviso = new TextView(this);
        aviso.setTextColor(0xFFA6ADBB);
        aviso.setPadding(0, dp(8), 0, dp(8));
        ajustes.addView(aviso);

        listaPcs = new LinearLayout(this);
        listaPcs.setOrientation(LinearLayout.VERTICAL);
        ajustes.addView(listaPcs);

        ajustes.addView(boton("Escanear código QR", v -> escanear()));
        ajustes.addView(boton("Pegar enlace copiado", v -> {
            ClipboardManager c = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
            ClipData datos = c.getPrimaryClip();
            if (datos != null && datos.getItemCount() > 0) {
                CharSequence t = datos.getItemAt(0).coerceToText(this);
                usar(t == null ? "" : t.toString(), true);
            } else {
                Toast.makeText(this, "No hay nada copiado", Toast.LENGTH_SHORT).show();
            }
        }));

        panelAjustes = new ScrollView(this);
        panelAjustes.setBackgroundColor(FONDO);
        panelAjustes.addView(ajustes);
        raiz.addView(panelAjustes, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        panelAjustes.setVisibility(View.GONE);
    }

    private void escanear() {
        IntentIntegrator lector = new IntentIntegrator(this);
        lector.setDesiredBarcodeFormats(IntentIntegrator.QR_CODE);
        lector.setPrompt("Apuntá al código QR que muestra la PC");
        lector.setBeepEnabled(false);
        lector.setOrientationLocked(false);
        lector.initiateScan();
    }

    private void pintarLista() {
        listaPcs.removeAllViews();
        JSONArray lista = pcs();
        if (lista.length() > 0) {
            TextView t = new TextView(this);
            t.setText("Tus PCs:");
            t.setTextColor(0xFFE8EAF0);
            t.setPadding(0, dp(8), 0, 0);
            listaPcs.addView(t);
        }
        for (int i = 0; i < lista.length(); i++) {
            JSONObject pc = lista.optJSONObject(i);
            final String url = pc.optString("enlace");
            final String nombre = pc.optString("nombre", "PC");
            final String mac = pc.optString("mac", "");
            final int idx = i;
            LinearLayout fila = new LinearLayout(this);
            fila.setOrientation(LinearLayout.HORIZONTAL);
            LinearLayout.LayoutParams flp = new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            flp.topMargin = dp(10);
            fila.setLayoutParams(flp);

            Button abrir = new Button(this);
            abrir.setText(nombre);
            abrir.setAllCaps(false);
            abrir.setGravity(Gravity.START | Gravity.CENTER_VERTICAL);
            LinearLayout.LayoutParams alp = new LinearLayout.LayoutParams(0,
                    ViewGroup.LayoutParams.WRAP_CONTENT, 1f);
            abrir.setLayoutParams(alp);
            abrir.setOnClickListener(v -> {
                prefs.edit().putInt("ultima", idx).apply();
                enlace = url;
                conectar();
            });
            fila.addView(abrir);

            if (!mac.isEmpty()) {
                Button power = new Button(this);
                power.setText("⏻");
                power.setOnClickListener(v -> new AlertDialog.Builder(this)
                        .setTitle("Encender " + nombre)
                        .setMessage("Enviar la señal de encendido (Wake-on-LAN). Solo funciona si"
                                + " este celular está en la misma red WiFi que la PC.")
                        .setPositiveButton("Encender", (d, w) -> encender(mac, nombre))
                        .setNegativeButton("Cancelar", null)
                        .show());
                fila.addView(power);
            }

            Button borrar = new Button(this);
            borrar.setText("✕");
            borrar.setOnClickListener(v -> new AlertDialog.Builder(this)
                    .setMessage("¿Quitar \"" + nombre + "\" de la lista?")
                    .setPositiveButton("Quitar", (d, w) -> {
                        JSONArray nueva = new JSONArray();
                        JSONArray act = pcs();
                        for (int j = 0; j < act.length(); j++) {
                            if (j != idx) {
                                nueva.put(act.optJSONObject(j));
                            }
                        }
                        guardarPcs(nueva);
                        prefs.edit().putInt("ultima", 0).apply();
                        pintarLista();
                    })
                    .setNegativeButton("Cancelar", null)
                    .show());
            fila.addView(borrar);
            listaPcs.addView(fila);
        }
    }

    private void mostrarAjustes(String mensaje) {
        conectado = false;
        web.loadUrl("about:blank");
        web.setVisibility(View.GONE);
        pintarLista();
        boolean hayPcs = pcs().length() > 0;
        aviso.setText(mensaje != null ? mensaje
                : hayPcs ? "Elegí una PC o agregá otra."
                : "Abrí el agente en la PC y escaneá el código QR que muestra. Queda guardado.");
        panelAjustes.setVisibility(View.VISIBLE);
        getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        pantallaCompleta(false);
    }

    private void pantallaCompleta(boolean activar) {
        if (Build.VERSION.SDK_INT < 30) {
            return;
        }
        WindowInsetsController c = getWindow().getInsetsController();
        if (c == null) {
            return;
        }
        if (activar) {
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            c.hide(WindowInsets.Type.systemBars());
        } else {
            c.show(WindowInsets.Type.systemBars());
        }
    }

    @Override
    public void onWindowFocusChanged(boolean conFoco) {
        super.onWindowFocusChanged(conFoco);
        if (conFoco && conectado) {
            pantallaCompleta(true);
        }
    }

    @Override
    public void onBackPressed() {
        if (!conectado) {
            finish();
            return;
        }
        boolean bloqueo = prefs.getBoolean("bloqueo", true);
        List<String> ops = new ArrayList<>();
        ops.add("Cambiar de PC");
        ops.add(bloqueo ? "Desactivar huella/PIN al abrir" : "Pedir huella/PIN al abrir");
        ops.add("Salir");
        ops.add("Cancelar");
        new AlertDialog.Builder(this)
                .setItems(ops.toArray(new String[0]), (DialogInterface d, int cual) -> {
                    if (cual == 0) {
                        mostrarAjustes(null);
                    } else if (cual == 1) {
                        if (!bloqueo && !puedeAutenticar()) {
                            Toast.makeText(this, "Primero configurá una huella o un PIN en el celular",
                                    Toast.LENGTH_LONG).show();
                            return;
                        }
                        prefs.edit().putBoolean("bloqueo", !bloqueo).apply();
                        Toast.makeText(this, !bloqueo ? "Va a pedir desbloqueo al abrir"
                                : "No va a pedir desbloqueo", Toast.LENGTH_SHORT).show();
                    } else if (cual == 2) {
                        finish();
                    }
                })
                .show();
    }

    @Override
    protected void onPause() {
        super.onPause();
        web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        raiz.removeView(web);
        web.destroy();
        super.onDestroy();
    }

    @Override
    protected void onActivityResult(int pedido, int resultado, Intent datos) {
        if (pedido == PEDIR_ARCHIVO) {
            Uri[] elegidos = null;
            if (resultado == RESULT_OK && datos != null) {
                if (datos.getClipData() != null) {
                    ClipData varios = datos.getClipData();
                    elegidos = new Uri[varios.getItemCount()];
                    for (int i = 0; i < elegidos.length; i++) {
                        elegidos[i] = varios.getItemAt(i).getUri();
                    }
                } else if (datos.getData() != null) {
                    elegidos = new Uri[]{datos.getData()};
                }
            }
            if (esperaArchivo != null) {
                esperaArchivo.onReceiveValue(elegidos);
                esperaArchivo = null;
            }
            return;
        }
        IntentResult qr = IntentIntegrator.parseActivityResult(pedido, resultado, datos);
        if (qr != null) {
            if (qr.getContents() != null) {
                usar(qr.getContents(), true);
            }
            return;
        }
        super.onActivityResult(pedido, resultado, datos);
    }

    // ---------- funciones que la página le pide a la app ----------

    private void cartel(String texto) {
        runOnUiThread(() -> Toast.makeText(this, texto, Toast.LENGTH_LONG).show());
    }

    private class Puente {
        @JavascriptInterface
        public void bajar(String nombre) {
            final String origen = enlace;
            new Thread(() -> descargar(origen, nombre)).start();
        }

        @JavascriptInterface
        public void copiar(String texto) {
            runOnUiThread(() -> {
                ClipboardManager c = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                c.setPrimaryClip(ClipData.newPlainText("Control remoto", texto));
            });
        }
    }

    private void descargar(String origen, String nombre) {
        Uri base = Uri.parse(origen);
        Uri destino = null;
        try {
            URL url = new URL(base.getScheme() + "://" + base.getEncodedAuthority()
                    + "/archivo/" + Uri.encode(nombre));
            HttpURLConnection con = (HttpURLConnection) url.openConnection();
            con.setRequestProperty("X-Clave", base.getFragment());
            con.setConnectTimeout(15000);
            con.setReadTimeout(30000);
            if (con.getResponseCode() != 200) {
                throw new java.io.IOException("respuesta " + con.getResponseCode());
            }
            ContentValues datos = new ContentValues();
            datos.put(MediaStore.Downloads.DISPLAY_NAME, nombre);
            datos.put(MediaStore.Downloads.IS_PENDING, 1);
            destino = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, datos);
            if (destino == null) {
                throw new java.io.IOException("no se pudo crear el archivo");
            }
            try (InputStream entrada = con.getInputStream();
                 OutputStream salida = getContentResolver().openOutputStream(destino)) {
                byte[] bloque = new byte[64 * 1024];
                int n;
                while ((n = entrada.read(bloque)) > 0) {
                    salida.write(bloque, 0, n);
                }
            }
            datos.clear();
            datos.put(MediaStore.Downloads.IS_PENDING, 0);
            getContentResolver().update(destino, datos, null, null);
            cartel("Guardado en Descargas: " + nombre);
        } catch (Exception e) {
            if (destino != null) {
                getContentResolver().delete(destino, null, null);
            }
            cartel("No se pudo bajar " + nombre);
        }
    }
}
