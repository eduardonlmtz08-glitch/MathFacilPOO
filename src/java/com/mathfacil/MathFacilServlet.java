package com.mathfacil;

import java.io.IOException;
import java.io.PrintWriter;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

/**
 * Servlet principal de MatemáticasFácil
 * Este archivo representa el CONTROLADOR en el patrón Orientado a Objetos.
 * Recibe peticiones del navegador y responde con información.
 *
 * URL: http://localhost:8080/MathFacil/info
 */
@WebServlet("/info")
public class MathFacilServlet extends HttpServlet {

    // Esta variable guarda cuántas veces alguien ha visitado la página
    private int visitas = 0;

    /**
     * Método GET: se llama cuando el navegador pide información.
     * Por ejemplo cuando escribes la URL y presionas Enter.
     */
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        // Contar visita
        visitas++;

        // Decirle al navegador que vamos a responder con HTML
        response.setContentType("text/html;charset=UTF-8");

        // Crear un objeto Tema (usando nuestra clase Tema.java)
        Tema algebra = new Tema("Álgebra Básica", "Ecuaciones con variables", "2° Secundaria");
        Tema fracciones = new Tema("Fracciones", "Partes de un entero", "1° Secundaria");
        Tema geometria = new Tema("Geometría", "Figuras y áreas", "1°-3° Secundaria");

        // Escribir la respuesta HTML
        PrintWriter out = response.getWriter();
        out.println("<!DOCTYPE html>");
        out.println("<html lang='es'>");
        out.println("<head><meta charset='UTF-8'/>");
        out.println("<title>Info del Sistema - MatemáticasFácil</title>");
        out.println("<link rel='stylesheet' href='css/estilo.css'/>");
        out.println("<link href='https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;700;800&display=swap' rel='stylesheet'>");
        out.println("</head><body>");

        out.println("<nav class='navbar'>");
        out.println("<div class='logo'>🧮 MatemáticasFácil</div>");
        out.println("<ul class='nav-links'>");
        out.println("<li><a href='index.html'>Inicio</a></li>");
        out.println("<li><a href='temas.html'>Temas</a></li>");
        out.println("<li><a href='ejercicios.html'>Ejercicios</a></li>");
        out.println("<li><a href='acerca.html'>Acerca de</a></li>");
        out.println("</ul></nav>");

        out.println("<section class='pagina-header'>");
        out.println("<h1>☕ Información del Servidor Java</h1>");
        out.println("<p>Esta página fue generada por un Servlet de Java</p>");
        out.println("</section>");

        out.println("<section style='padding:48px; max-width:800px; margin:0 auto;'>");

        // Mostrar estadísticas del servidor
        out.println("<div class='acerca-card'>");
        out.println("<span class='acerca-icono'>📊</span>");
        out.println("<h2>Estadísticas del Sistema</h2>");
        out.println("<p>Esta página ha sido visitada <strong>" + visitas + " veces</strong> desde que el servidor inició.</p>");
        out.println("<br/><p>Esto demuestra que Java (el Servlet) está funcionando correctamente como <strong>backend</strong> (la parte invisible que trabaja en el servidor).</p>");
        out.println("</div>");

        // Mostrar los temas usando los objetos Java
        out.println("<br/><div class='acerca-card'>");
        out.println("<span class='acerca-icono'>📚</span>");
        out.println("<h2>Temas disponibles (generados desde Java)</h2>");
        out.println("<p>Los siguientes objetos <strong>Tema</strong> fueron creados en Java y enviados aquí:</p><br/>");

        out.println(generarTarjetaTema(algebra));
        out.println(generarTarjetaTema(fracciones));
        out.println(generarTarjetaTema(geometria));
        out.println("</div>");

        out.println("<br/><div style='text-align:center'>");
        out.println("<a href='index.html' class='btn-principal'>← Volver al Inicio</a>");
        out.println("</div>");

        out.println("</section>");
        out.println("<footer class='footer'><p>🧮 MatemáticasFácil — Servlet activo ✅</p></footer>");
        out.println("</body></html>");
    }

    /**
     * Método auxiliar que genera el HTML para mostrar un objeto Tema.
     */
    private String generarTarjetaTema(Tema tema) {
        return "<div style='background:#F7F9FC; border-radius:12px; padding:16px 20px; margin-bottom:12px;'>"
             + "<strong>" + tema.getNombre() + "</strong> — "
             + tema.getDescripcion()
             + " <span style='background:#FFE0D4; color:#FF6B35; padding:2px 10px; border-radius:50px; font-size:0.85rem; margin-left:8px;'>"
             + tema.getNivel()
             + "</span></div>";
    }
}