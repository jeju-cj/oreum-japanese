package kr.jejucj.oreumjapanese;

import android.Manifest;
import android.app.Activity;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Locale;
import org.json.JSONObject;

/** 오름 일본어 웹앱 주소를 여는 앱. 학습 내용은 웹에서 받아 오므로 웹이 바뀌면 앱도 바로 바뀐다.
 *  폰 음성 읽기(TTS)·음성 인식·하루 알림을 웹앱에 이어 준다. */
public class MainActivity extends Activity {
    static final String APP_URL = "https://jeju-cj.github.io/oreum-japanese/";
    static final String PREFS = "study";
    private static final int MIC = 51, NOTI = 52;
    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private SpeechRecognizer rec;
    private String pendingLang = null;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        tts = new TextToSpeech(this, st -> ttsReady = st == TextToSpeech.SUCCESS);
        web.addJavascriptInterface(new Bridge(), "AndroidBridge");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (u.toString().startsWith(APP_URL)) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
                return true;
            }
        });
        if (state != null) web.restoreState(state); else web.loadUrl(APP_URL);
        DailyAlarm.schedule(this);
    }

    private void js(String fn, String arg) {
        final String code = "window." + fn + " && window." + fn + "(" + JSONObject.quote(arg) + ")";
        runOnUiThread(() -> web.evaluateJavascript(code, null));
    }

    private void startListening(String lang) {
        if (!SpeechRecognizer.isRecognitionAvailable(this)) { js("onSpeechError", "unavailable"); return; }
        if (rec == null) rec = SpeechRecognizer.createSpeechRecognizer(this);
        rec.setRecognitionListener(new RecognitionListener() {
            public void onResults(Bundle b) {
                ArrayList<String> r = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                if (r != null && !r.isEmpty()) js("onSpeechResult", r.get(0)); else js("onSpeechError", "empty");
            }
            public void onError(int e) { js("onSpeechError", "error " + e); }
            public void onReadyForSpeech(Bundle b) {}
            public void onBeginningOfSpeech() {}
            public void onRmsChanged(float v) {}
            public void onBufferReceived(byte[] b) {}
            public void onEndOfSpeech() {}
            public void onPartialResults(Bundle b) {}
            public void onEvent(int t, Bundle b) {}
        });
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        rec.startListening(i);
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        if (code == MIC) {
            if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED && pendingLang != null) startListening(pendingLang);
            else js("onSpeechError", "denied");
            pendingLang = null;
        }
        super.onRequestPermissionsResult(code, perms, res);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.__appBack ? window.__appBack() : false", v -> {
            if (!"true".equals(v)) { if (web.canGoBack()) web.goBack(); else finish(); }
        });
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (rec != null) rec.destroy();
        super.onDestroy();
    }

    class Bridge {
        /** 문장을 폰 음성으로 읽기. lang 예: en-US, ja-JP */
        @JavascriptInterface
        public boolean speak(String text, String lang, double rate) {
            if (!ttsReady) return false;
            int ok = tts.setLanguage(Locale.forLanguageTag(lang));
            if (ok == TextToSpeech.LANG_MISSING_DATA || ok == TextToSpeech.LANG_NOT_SUPPORTED) { js("onSpeakError", lang); return false; }
            tts.setSpeechRate((float) rate);
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "say");
            return true;
        }
        @JavascriptInterface
        public void stop() { if (tts != null) tts.stop(); }
        /** 따라 말하기: 결과는 window.onSpeechResult(text) 또는 window.onSpeechError(msg) 로 돌아간다 */
        @JavascriptInterface
        public void listen(String lang) {
            runOnUiThread(() -> {
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) startListening(lang);
                else { pendingLang = lang; requestPermissions(new String[]{ Manifest.permission.RECORD_AUDIO }, MIC); }
            });
        }
        /** 알림 시각 바꾸기 "HH:MM" */
        @JavascriptInterface
        public void setAlarm(String hhmm) {
            getSharedPreferences(PREFS, MODE_PRIVATE).edit().putString("alarm", hhmm).apply();
            if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED)
                runOnUiThread(() -> requestPermissions(new String[]{ "android.permission.POST_NOTIFICATIONS" }, NOTI));
            DailyAlarm.schedule(MainActivity.this);
        }
        /** 오늘 공부했다고 표시 (그날은 알림을 보내지 않는다) */
        @JavascriptInterface
        public void studied() {
            getSharedPreferences(PREFS, MODE_PRIVATE).edit().putInt("lastDay", DailyAlarm.today()).apply();
        }
    }
}
