package com.mathfacil;

/**
 * Clase Tema - Representa un tema de matemáticas.
 * Este es un ejemplo de PROGRAMACIÓN ORIENTADA A OBJETOS (POO):
 * - Tiene ATRIBUTOS (nombre, descripcion, nivel)
 * - Tiene MÉTODOS (getNombre, getDescripcion, getNivel, toString)
 * - Se pueden crear muchos objetos de esta clase
 */
public class Tema {

    // === ATRIBUTOS (las "características" del tema) ===
    private String nombre;       // El nombre del tema, ej: "Álgebra"
    private String descripcion;  // Una descripción corta
    private String nivel;        // El nivel escolar, ej: "2° Secundaria"

    // === CONSTRUCTOR (cómo se "crea" un nuevo tema) ===
    /**
     * Crea un nuevo objeto Tema con la información dada.
     * @param nombre      El nombre del tema
     * @param descripcion Una descripción
     * @param nivel       El nivel escolar para el que es
     */
    public Tema(String nombre, String descripcion, String nivel) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.nivel = nivel;
    }

    // === GETTERS (para obtener el valor de cada atributo) ===
    public String getNombre() {
        return nombre;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public String getNivel() {
        return nivel;
    }

    // === SETTERS (para cambiar el valor de cada atributo) ===
    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public void setNivel(String nivel) {
        this.nivel = nivel;
    }

    // === toString: muestra el objeto como texto ===
    @Override
    public String toString() {
        return "Tema{nombre='" + nombre + "', nivel='" + nivel + "'}";
    }
}
