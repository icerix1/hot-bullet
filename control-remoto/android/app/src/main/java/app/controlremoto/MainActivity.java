package app.controlremoto;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentValues;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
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
import android.widget.TextView;
import android.widget.Toast;

import com.google.zxing.integration.android.IntentIntegrator;
import com.google.zxing.integration.android.IntentResult;

import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Muestra la pagina del agente de la PC en pantalla completa.
 * Guarda el enlace, lo lee de un codigo QR y mantiene la pantalla encendida.
 */
public class MainActivity extends Activity {
    private static final int PEDIR_ARCHIVO = 7001;
    private static final int FONDO = 0xFF0F1115;
    private static final Pattern URL_EN_TEXTO = Pattern.compile("https?://\\S+");

    private SharedPreferences prefs;
    private FrameLayout raiz;
    private WebView web;
    private LinearLayout ajustes;
    private EditText campo;
    private TextView aviso;
    private ValueCallback<Uri[]> esperaArchivo;
    private String enlace = "";
    private boolean conectado = false;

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
            // La app dibuja de borde a borde y deja lugar a mano para barras y teclado.
            getWindow().setDecorFitsSystemWindows(false);
            raiz.setOnApplyWindowInsetsListener((v, insets) -> {
                Insets b = insets.getInsets(WindowInsets.Type.systemBars()
                        | WindowInsets.Type.ime() | WindowInsets.Type.displayCutout());
                v.setPadding(b.left, b.top, b.right, b.bottom);
                return WindowInsets.CONSUMED;
            });
        }

        enlace = prefs.getString("enlace", "");
        String compartido = enlaceCompartido(getIntent());
        if (compartido != null) {
            usar(compartido);
        } else if (!enlace.isEmpty()) {
            conectar();
        } else {
            mostrarAjustes(null);
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        String compartido = enlaceCompartido(intent);
        if (compartido != null) {
            usar(compartido);
        }
    }

    /** Devuelve el enlace si la app se abrio con "Compartir" desde otra app. */
    private String enlaceCompartido(Intent intent) {
        if (intent == null || !Intent.ACTION_SEND.equals(intent.getAction())) {
            return null;
        }
        return intent.getStringExtra(Intent.EXTRA_TEXT);
    }

    // ---------- pagina ----------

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
                try {  // cualquier otro sitio se abre en el navegador, no adentro de la app
                    startActivity(new Intent(Intent.ACTION_VIEW, destino));
                } catch (Exception ignorado) {
                    // sin navegador instalado: no hacer nada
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
        ajustes.setVisibility(View.GONE);
        web.setVisibility(View.VISIBLE);
        web.loadUrl(enlace);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        pantallaCompleta(true);
    }

    /** Valida y guarda un enlace (escaneado, pegado o compartido) y se conecta. */
    private void usar(String texto) {
        Matcher m = URL_EN_TEXTO.matcher(texto == null ? "" : texto.trim());
        if (!m.find() || !m.group().contains("#")) {
            mostrarAjustes("Ese no parece el enlace de la PC. Tiene que empezar con http y terminar"
                    + " con la clave después del signo #.");
            return;
        }
        enlace = m.group();
        prefs.edit().putString("enlace", enlace).apply();
        conectar();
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
        ajustes.setGravity(Gravity.CENTER_VERTICAL);
        ajustes.setPadding(dp(24), dp(24), dp(24), dp(24));
        ajustes.setBackgroundColor(FONDO);

        TextView titulo = new TextView(this);
        titulo.setText("Control remoto");
        titulo.setTextSize(24);
        titulo.setTextColor(0xFFE8EAF0);
        ajustes.addView(titulo);

        aviso = new TextView(this);
        aviso.setTextColor(0xFFA6ADBB);
        aviso.setPadding(0, dp(8), 0, dp(16));
        ajustes.addView(aviso);

        campo = new EditText(this);
        campo.setHint("Enlace de la PC");
        campo.setSingleLine(true);
        campo.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_URI);
        ajustes.addView(campo);

        ajustes.addView(boton("Escanear código QR", v -> {
            IntentIntegrator lector = new IntentIntegrator(this);
            lector.setDesiredBarcodeFormats(IntentIntegrator.QR_CODE);
            lector.setPrompt("Apuntá al código QR que muestra la PC");
            lector.setBeepEnabled(false);
            lector.setOrientationLocked(false);
            lector.initiateScan();
        }));
        ajustes.addView(boton("Pegar enlace copiado", v -> {
            ClipboardManager c = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
            ClipData datos = c.getPrimaryClip();
            if (datos != null && datos.getItemCount() > 0) {
                CharSequence t = datos.getItemAt(0).coerceToText(this);
                campo.setText(t == null ? "" : t.toString().trim());
            }
        }));
        ajustes.addView(boton("Conectar", v -> usar(campo.getText().toString())));

        raiz.addView(ajustes, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        ajustes.setVisibility(View.GONE);
    }

    private void mostrarAjustes(String mensaje) {
        conectado = false;
        web.loadUrl("about:blank");
        web.setVisibility(View.GONE);
        campo.setText(enlace);
        aviso.setText(mensaje != null ? mensaje
                : "Abrí el agente en la PC y escaneá el código QR que muestra. El enlace queda guardado.");
        ajustes.setVisibility(View.VISIBLE);
        getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        pantallaCompleta(false);
    }

    private void pantallaCompleta(boolean activar) {
        if (Build.VERSION.SDK_INT < 30) {
            return;  // en Android 10 se dejan las barras: ocultarlas rompe el ajuste al teclado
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
        new AlertDialog.Builder(this)
                .setItems(new String[]{"Cambiar el enlace de la PC", "Salir", "Cancelar"}, (d, cual) -> {
                    if (cual == 0) {
                        mostrarAjustes(null);
                    } else if (cual == 1) {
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
                usar(qr.getContents());
            }
            return;
        }
        super.onActivityResult(pedido, resultado, datos);
    }

    // ---------- funciones que la pagina le pide a la app ----------

    private void cartel(String texto) {
        runOnUiThread(() -> Toast.makeText(this, texto, Toast.LENGTH_LONG).show());
    }

    private class Puente {
        /** Baja un archivo de la carpeta compartida de la PC a Descargas del celular. */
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
