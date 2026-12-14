export const initialServices = [
    {
        id: 'servicio-corte-brushing',
        nombre: 'Corte y brushing',
        descripcion: 'Corte personalizado y peinado con brushing.',
        duracionMinutos: 60,
        precio: null,
        activo: false
    },
    {
        id: 'servicio-coloracion',
        nombre: 'Coloración y reflejos',
        descripcion: 'Color a medida para renovar o iluminar tu cabello.',
        duracionMinutos: 150,
        precio: null,
        activo: false
    },
    {
        id: 'servicio-tratamiento',
        nombre: 'Tratamiento capilar',
        descripcion: 'Nutrición profunda para recuperar suavidad y brillo.',
        duracionMinutos: 60,
        precio: null,
        activo: false
    },
    {
        id: 'servicio-peinado-eventos',
        nombre: 'Peinado para eventos',
        descripcion: 'Un look especial pensado para tu ocasión.',
        duracionMinutos: 90,
        precio: null,
        activo: false
    }
];

export function createInitialData() {
    return {
        usuarios: [],
        clientes: [],
        barberos: [],
        turnos: [],
        servicios: structuredClone(initialServices)
    };
}
