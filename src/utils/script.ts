export const formatearFecha = (fechaISO: string): string => {
    const fecha = new Date(fechaISO);
    const ahora = new Date();
    const diferenciaMs = ahora.getTime() - fecha.getTime();
    const segundos = Math.floor(diferenciaMs / 1000);
    const minutos = Math.floor(segundos / 60);
    const horas = Math.floor(minutos / 60);

    // Mostrar "hace un momento" si es muy reciente (menos de 5 segundos o negativo)
    if (segundos <= 5 || segundos < 0) {
        return 'hace un momento';
    }

    // Si fue hace segundos
    if (segundos < 60) {
        return `hace ${segundos} segundo${segundos !== 1 ? 's' : ''}`;
    }

    // Si fue hace menos de 1 hora
    if (minutos < 60) {
        return `hace ${minutos} minuto${minutos !== 1 ? 's' : ''}`;
    }

    // Si fue hace menos de 24 horas (mismo día)
    if (horas < 24 && fecha.toDateString() === ahora.toDateString()) {
        return `hace ${horas} hora${horas !== 1 ? 's' : ''}`;
    }

    const diasSemana = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
    const esMismaSemana = ahora.getFullYear() === fecha.getFullYear() &&
        getWeekNumber(ahora) === getWeekNumber(fecha);

    if (esMismaSemana) {
        const dia = diasSemana[fecha.getDay()];
        const hora = fecha.toLocaleTimeString('es-PE', {
            hour: '2-digit',
            minute: '2-digit',
        });
        return `${dia} a las ${hora}`;
    }

    const esMismoAño = fecha.getFullYear() === ahora.getFullYear();

    return fecha.toLocaleDateString("es-PE", {
        day: "numeric",
        month: "long",
        ...(esMismoAño ? {} : { year: "numeric" }),
    });
};

const getWeekNumber = (date: Date): number => {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
};

export const formatearFechaLarga = (fecha: string | Date | null | undefined) => {
  if (!fecha) return "Fecha no disponible";

  const date = new Date(fecha);
  if (isNaN(date.getTime())) {
    return "Fecha inválida";
  }

  return new Intl.DateTimeFormat("es-PE", {
    weekday: "long",   
    day: "numeric",    
    month: "long",     
    year: "numeric",   
    hour: "numeric",   
    minute: "2-digit", 
    hour12: true       
  }).format(date);
}

