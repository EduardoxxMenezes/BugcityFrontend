import com.sun.net.httpserver.HttpServer;
import java.net.InetSocketAddress;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;

/** Servidor local de arquivos da interface. Execute com java BugCity.java. */
public class BugCity {
    static final Map<String, String> TIPOS = Map.of(
        "html", "text/html; charset=utf-8", "css", "text/css; charset=utf-8",
        "js", "text/javascript; charset=utf-8", "svg", "image/svg+xml",
        "png", "image/png", "webp", "image/webp", "woff2", "font/woff2"
    );
    public static void main(String[] args) throws Exception {
        Path pasta = Path.of(".").toRealPath();
        if (!Files.exists(pasta.resolve("index.html"))) {
            System.err.println("Abra o terminal na pasta com o index.html.");
            return;
        }
        int porta = args.length == 0 ? 8081 : Integer.parseInt(args[0]);
        var servidor = HttpServer.create(new InetSocketAddress("127.0.0.1", porta), 0);
        servidor.createContext("/", pedido -> {
            try (pedido) {
                String caminho = pedido.getRequestURI().getPath();
                if (caminho.equals("/")) caminho = "/index.html";
                if (!pedido.getRequestMethod().equals("GET") && !pedido.getRequestMethod().equals("HEAD")) {
                    pedido.sendResponseHeaders(405, -1);
                    return;
                }
                String tipo = TIPOS.get(caminho.substring(caminho.lastIndexOf('.') + 1));
                Path arquivo = pasta.resolve(caminho.substring(1)).normalize();
                if (tipo == null || !arquivo.startsWith(pasta) || !Files.isRegularFile(arquivo)
                    || !arquivo.toRealPath().startsWith(pasta)) {
                    pedido.sendResponseHeaders(404, -1);
                    return;
                }
                pedido.getResponseHeaders().set("Content-Type", tipo);
                pedido.getResponseHeaders().set("X-Content-Type-Options", "nosniff");
                pedido.getResponseHeaders().set("Cache-Control", "no-cache");
                if (pedido.getRequestMethod().equals("HEAD")) pedido.sendResponseHeaders(200, -1);
                else {
                    pedido.sendResponseHeaders(200, Files.size(arquivo));
                    Files.copy(arquivo, pedido.getResponseBody());
                }
            }
        });
        servidor.start();
        System.out.println("BugCity • http://127.0.0.1:" + servidor.getAddress().getPort() + " • Ctrl+C para encerrar");
    }
}
