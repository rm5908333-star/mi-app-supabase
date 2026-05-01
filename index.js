import { createClient } from '@supabase/supabase-js'

// Configuración de credenciales (Ya con tus llaves aplicadas)
const supabaseUrl = 'https://vovspblyjmpxbypbpfnv.supabase.co' 
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZvdnNwYmx5am1weGJ5cGJwZm52Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2NDg4MjMsImV4cCI6MjA5MzIyNDgyM30.dA6X8nI6J9MFPQ8wTAOtKgCTmqHiZ8AORpywpiSEhQM'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
    console.log("Conectando con Supabase...");
    
    try {
        const { data, error } = await supabase
            .from('ESTUDIANTE')
            .select('*')

        if (error) {
            console.error('Error en la consulta:', error.message)
            return;
        }

        if (data && data.length > 0) {
            console.log('✅ Datos recuperados con éxito:');
            console.table(data); // Esto lo mostrará en una tablita muy ordenada
        } else {
            console.log('⚠️ La conexión fue exitosa, pero la tabla "estudiantes" está vacía.');
        }

    } catch (err) {
        console.error('Error inesperado:', err.message);
    }
}

// Ejecución controlada
obtenerEstudiantes();