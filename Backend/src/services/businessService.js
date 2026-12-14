const businessInfo = {
    nombre: 'Lumen Estudio',
    direccion: 'Av. Cabildo 1890, Belgrano, CABA',
    horario: 'Martes a sábado, de 09:00 a 19:00',
    descripcion: 'Un espacio de cuidado capilar para encontrar un estilo propio. Nuestro equipo combina técnica, asesoramiento y atención personalizada.',
    diasAtencion: [2, 3, 4, 5, 6],
    horarioApertura: '09:00',
    horarioCierre: '19:00'
};

class BusinessService {
    getInfo() {
        return { ...businessInfo, diasAtencion: [...businessInfo.diasAtencion] };
    }
}

export default new BusinessService();
