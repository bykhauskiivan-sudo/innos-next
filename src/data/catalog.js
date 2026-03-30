export const catalogData = [
  { 
    id: 'vf6', 
    name: 'ВФ6', 
    category: 'milling-3axis', 
    type: 'Фрезерный 3-осевой', 
    img: 'https://stanki-innos.ru/img/cat/innos-vf6.png', 
    features: { 'Размер стола': '800x400 мм', 'Шпиндель': '10 000 об/мин', 'Конус': 'BT40', 'Мощность': '7.5 / 11 кВт', 'CNC': 'Fanuc / Siemens' } 
  },
  { 
    id: 'vf8', 
    name: 'ВФ8', 
    category: 'milling-3axis', 
    type: 'Фрезерный 3-осевой', 
    img: 'https://stanki-innos.ru/img/cat/innos-vf6.png', 
    features: { 'Размер стола': '1000x500 мм', 'Шпиндель': '10 000 об/мин', 'Конус': 'BT40', 'Мощность': '11 / 15 кВт', 'CNC': 'Fanuc / Siemens' } 
  },
  { 
    id: 'vf10', 
    name: 'ВФ10', 
    category: 'milling-3axis', 
    type: 'Фрезерный 3-осевой', 
    img: 'https://stanki-innos.ru/img/cat/innos-vf6.png', 
    features: { 'Размер стола': '1100x600 мм', 'Шпиндель': '8 000 об/мин', 'Конус': 'BT40 / BT50', 'Мощность': '15 / 18.5 кВт', 'CNC': 'Fanuc / Siemens' } 
  },
  { 
    id: 't160-200', 
    name: 'Т160/200', 
    category: 'lathe-inclined', 
    type: 'Токарный наклонный', 
    img: 'https://stanki-innos.ru/img/cat/innos-T160-200.png', 
    features: { 'Макс. диаметр': '320 мм', 'Макс. длина': '300 мм', 'Обороты': '4 000 об/мин', 'Патрон': '6"', 'Точность': 'ISO 230-2' } 
  },
  { 
    id: 't200', 
    name: 'Т200', 
    category: 'lathe-inclined', 
    type: 'Токарный наклонный', 
    img: 'https://stanki-innos.ru/img/cat/innos-T160-200.png', 
    features: { 'Макс. диаметр': '400 мм', 'Макс. длина': '400 мм', 'Обороты': '3 500 об/мин', 'Патрон': '8"', 'Точность': 'ISO 230-2' } 
  },
  { 
    id: 'bt400', 
    name: 'ВТ400', 
    category: 'lathe-straight', 
    type: 'Вертикально-токарный', 
    img: 'https://stanki-innos.ru/img/cat/innos-bt400.png', 
    features: { 'Патрон': '400 мм', 'Размер детали': 'Ø500x400 мм', 'Вес детали': '500 кг', 'Мощность': '18.5 кВт', 'Обороты': '2 000 об/мин' } 
  },
];

export const categories = [
  { id: 'all', label: 'Всё оборудование' },
  { id: 'milling-3axis', label: 'Фрезерные 3-осевые' },
  { id: 'milling-5axis', label: 'Фрезерные 5-осевые (скоро)' },
  { id: 'lathe-inclined', label: 'Токарные (наклонная станина)' },
  { id: 'lathe-straight', label: 'Вертикально-токарные' },
];
