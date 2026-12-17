import { FaqItem } from '../../shared/interfaces';

/** Preguntas frecuentes de compra (editables). */
export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'tallas',
    question: '¿Cómo sé cuál es mi talla?',
    answer:
      'Manejamos tallas colombianas de la 37 a la 44. En cada producto encontrarás la guía de tallas con el largo del pie en centímetros y su equivalencia en talla US. Si estás entre dos tallas, escríbenos por WhatsApp y te asesoramos.',
  },
  {
    id: 'envios',
    question: '¿Cuánto tarda el envío y cuánto cuesta?',
    answer:
      'Enviamos a toda Colombia. El tiempo de entrega y el costo dependen de tu ciudad: te los confirmamos en el chat de WhatsApp antes de despachar tu pedido.',
  },
  {
    id: 'cambios',
    question: '¿Puedo cambiar la talla si no me queda?',
    answer:
      'Sí. Escríbenos por WhatsApp con tu número de pedido y la talla que necesitas; el cambio está sujeto a disponibilidad y el par debe estar sin uso y en su caja original.',
  },
  {
    id: 'pagos',
    question: '¿Qué métodos de pago aceptan?',
    answer:
      'Transferencia bancaria, Nequi / Daviplata y pago contraentrega. Eliges el método al enviar tu pedido y te compartimos los datos en el chat.',
  },
  {
    id: 'pedido',
    question: '¿Cómo hago mi pedido?',
    answer:
      'Agrega tus pares al carrito, completa tus datos de entrega y pulsa “Enviar pedido por WhatsApp”. Se abrirá el chat con el pedido armado para que lo confirmes con nosotros.',
  },
];
