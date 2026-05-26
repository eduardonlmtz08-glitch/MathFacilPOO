package com.mathfacil;

/**
 * Clase Ejercicio - Representa un ejercicio/pregunta de matemáticas.
 * Otro ejemplo de PROGRAMACIÓN ORIENTADA A OBJETOS.
 * Un Ejercicio pertenece a un Tema (relación entre clases).
 */
public class Ejercicio {

    // === ATRIBUTOS ===
    private int id;              // Número del ejercicio
    private String pregunta;     // El texto de la pregunta
    private String respuesta;    // La respuesta correcta
    private String temaNombre;   // A qué tema pertenece
    private int dificultad;      // 1=Fácil, 2=Medio, 3=Difícil

    // === CONSTRUCTOR ===
    public Ejercicio(int id, String pregunta, String respuesta, String temaNombre, int dificultad) {
        this.id = id;
        this.pregunta = pregunta;
        this.respuesta = respuesta;
        this.temaNombre = temaNombre;
        this.dificultad = dificultad;
    }

    // === MÉTODO: verificar si una respuesta del estudiante es correcta ===
    /**
     * Compara la respuesta del estudiante con la correcta.
     * Ignora mayúsculas y espacios de más.
     * @param respuestaEstudiante Lo que el estudiante respondió
     * @return true si es correcto, false si no
     */
    public boolean verificarRespuesta(String respuestaEstudiante) {
        if (respuestaEstudiante == null) return false;
        return respuestaEstudiante.trim().equalsIgnoreCase(this.respuesta.trim());
    }

    // === MÉTODO: obtener el nivel de dificultad como texto ===
    public String getDificultadTexto() {
        switch (dificultad) {
            case 1: return "Fácil";
            case 2: return "Medio";
            case 3: return "Difícil";
            default: return "Desconocido";
        }
    }

    // === GETTERS ===
    public int getId() { return id; }
    public String getPregunta() { return pregunta; }
    public String getRespuesta() { return respuesta; }
    public String getTemaNombre() { return temaNombre; }
    public int getDificultad() { return dificultad; }

    // === SETTERS ===
    public void setId(int id) { this.id = id; }
    public void setPregunta(String pregunta) { this.pregunta = pregunta; }
    public void setRespuesta(String respuesta) { this.respuesta = respuesta; }
    public void setTemaNombre(String temaNombre) { this.temaNombre = temaNombre; }
    public void setDificultad(int dificultad) { this.dificultad = dificultad; }

    @Override
    public String toString() {
        return "Ejercicio #" + id + ": " + pregunta + " [" + getDificultadTexto() + "]";
    }
}
