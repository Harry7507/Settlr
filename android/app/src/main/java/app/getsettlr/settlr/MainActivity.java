package app.getsettlr.settlr;

import android.content.res.Configuration;
import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    private View rootContentView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        rootContentView = findViewById(android.R.id.content);
        if (rootContentView != null) {
            boolean systemNight =
                (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK)
                == Configuration.UI_MODE_NIGHT_YES;
            applySystemBarAppearance(systemNight ? "#1e1e1e" : "#f0f0f0", systemNight);

            ViewCompat.setOnApplyWindowInsetsListener(rootContentView, (view, windowInsets) -> {
                Insets bars = windowInsets.getInsets(
                    WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
                );
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return new WindowInsetsCompat.Builder(windowInsets)
                    .setInsets(WindowInsetsCompat.Type.systemBars(), Insets.NONE)
                    .setInsets(WindowInsetsCompat.Type.displayCutout(), Insets.NONE)
                    .build();
            });
            ViewCompat.requestApplyInsets(rootContentView);
        }

        if (getBridge() != null && getBridge().getWebView() != null) {
            WebView webView = getBridge().getWebView();
            webView.addJavascriptInterface(new SystemBarBridge(), "SettlrSystemBars");
        }
    }

    private void applySystemBarAppearance(String hexColor, boolean isDark) {
        int parsedColor;
        try {
            parsedColor = Color.parseColor(hexColor);
        } catch (IllegalArgumentException ignored) {
            parsedColor = isDark ? Color.parseColor("#1e1e1e") : Color.parseColor("#f0f0f0");
        }

        if (rootContentView != null) {
            rootContentView.setBackgroundColor(parsedColor);
        }

        WindowInsetsControllerCompat controller =
            WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (controller != null) {
            controller.setAppearanceLightStatusBars(!isDark);
            controller.setAppearanceLightNavigationBars(!isDark);
        }
    }

    private final class SystemBarBridge {
        @JavascriptInterface
        public void setAppearance(final String hexColor, final boolean isDark) {
            runOnUiThread(() -> applySystemBarAppearance(hexColor, isDark));
        }
    }
}
