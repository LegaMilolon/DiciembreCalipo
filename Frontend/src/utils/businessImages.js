const image = (photo, width = 1400) =>
    `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=85`;

export const businessImages = {
    coverImage: image('photo-1560066984-138dadb4c035', 2200),
    interiorImage: image('photo-1521590832167-7bcbfaa6381f', 1100),
    locationImages: [
        {
            image: image('photo-1521590832167-7bcbfaa6381f', 900),
            alt: 'Interior luminoso de Lumen Estudio'
        },
        {
            image: image('photo-1560066984-138dadb4c035', 900),
            alt: 'Espacio de peluquería y cuidado capilar'
        }
    ],
    serviceImages: {
        'servicio-corte-brushing': {
            image: image('photo-1522337360788-8b13dee7a37e', 900),
            alt: 'Cuidado y peinado profesional del cabello',
            position: 'center 45%'
        },
        'servicio-coloracion': {
            image: image('photo-1524250502761-1ac6f2e30d43', 900),
            alt: 'Coloración de cabello en salón',
            position: 'center 40%'
        },
        'servicio-tratamiento': {
            image: image('photo-1519699047748-de8e457a634e', 900),
            alt: 'Tratamiento y cuidado capilar',
            position: 'center 45%'
        },
        'servicio-peinado-eventos': {
            image: image('photo-1522337360788-8b13dee7a37e', 900),
            alt: 'Peinado profesional para una ocasión especial',
            position: 'center 45%'
        }
    }
};
