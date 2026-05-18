export const ROWS = [
  { fio:"Иванов Алексей Николаевич",   date:"12.01.2024", status:"Активен",     category:"Менеджер",    dept:"Продажи",    subdept:"Прямые продажи", email:"ivanov@corp.ru",    phone:"+7 900 123-45-67", inn:"772512345678" },
  { fio:"Петрова Мария Сергеевна",      date:"03.03.2023", status:"В отпуске",   category:"Аналитик",    dept:"Аналитика",  subdept:"Продуктовая",    email:"petrova@corp.ru",   phone:"+7 901 234-56-78", inn:"781023456789" },
  { fio:"Сидоров Дмитрий Игоревич",    date:"15.07.2022", status:"Активен",     category:"Разработчик", dept:"Разработка", subdept:"Backend",         email:"sidorov@corp.ru",   phone:"+7 902 345-67-89", inn:"770134567890" },
  { fio:"Козлова Анна Владимировна",   date:"28.11.2023", status:"Заблокирован",category:"Менеджер",    dept:"HR",         subdept:"Рекрутмент",      email:"kozlova@corp.ru",   phone:"",                 inn:"773045678901" },
  { fio:"Новиков Павел Андреевич",      date:"07.04.2024", status:"Активен",     category:"Дизайнер",    dept:"Дизайн",     subdept:"UX",              email:"novikov@corp.ru",   phone:"+7 904 567-89-01", inn:"774056789012" },
  { fio:"Морозова Екатерина Юрьевна",  date:"19.09.2023", status:"В отпуске",   category:"Аналитик",    dept:"Аналитика",  subdept:"Продуктовая",    email:"",                  phone:"+7 905 678-90-12", inn:"775067890123" },
  { fio:"Волков Сергей Александрович", date:"02.02.2024", status:"Активен",     category:"Разработчик", dept:"Разработка", subdept:"Frontend",        email:"volkov@corp.ru",    phone:"+7 906 789-01-23", inn:"" },
  { fio:"Зайцева Ольга Михайловна",    date:"14.06.2022", status:"Заблокирован",category:"Менеджер",    dept:"Продажи",    subdept:"Партнёры",        email:"zaitseva@corp.ru",  phone:"+7 907 890-12-34", inn:"777089012345" },
  { fio:"Кузнецова Ольга Владимировна",date:"28.09.2023", status:"В командировке",category:"Дизайнер", dept:"Маркетинг",  subdept:"Брендинг",        email:"kuznetsova@corp.ru",phone:"+7 908 901-23-45", inn:"778090123456" },
  { fio:"Морозов Алексей Евгеньевич",  date:"11.11.2021", status:"На больничном",category:"Тестировщик",dept:"Разработка", subdept:"QA",              email:"morozov.a@corp.ru", phone:"+7 909 012-34-56", inn:"779001234567" },
  { fio:"Васильева Татьяна Петровна",   date:"05.05.2020", status:"Удалённо",    category:"Администратор",dept:"HR",       subdept:"Кадры",           email:"vasilieva@corp.ru", phone:"+7 910 123-45-67", inn:"780012345678" },
  { fio:"Новиков Сергей Андреевич",     date:"22.12.2019", status:"В ожидании подтверждения",category:"Специалист по маркетингу",dept:"Финансы",subdept:"Бухгалтерия",email:"novikov.s@corp.ru",phone:"+7 911 234-56-78",inn:"781123456789" },
  { fio:"Федорова Наталья Константиновна",date:"30.06.2018",status:"Приостановлен",category:"Инженер поддержки",dept:"Дизайн",subdept:"Графика",email:"fedorova@corp.ru",phone:"+7 912 345-67-89",inn:"782234567890" },
  { fio:"Смирнов Михаил Викторович",    date:"14.02.2017", status:"Архивирован", category:"Продакт-менеджер",dept:"Дизайн", subdept:"Продукт",     email:"smirnov.m@corp.ru", phone:"+7 913 456-78-90", inn:"783345678901" },
  { fio:"Зайцева Елена Юрьевна",        date:"19.08.2016", status:"Тестовый режим",category:"HR-менеджер",dept:"Аналитика",subdept:"BI",              email:"zaitseva.e@corp.ru",phone:"+7 914 567-89-01", inn:"784456789012" },
  { fio:"Григорьев Максим Павлович",    date:"07.04.2025", status:"На обучении", category:"Контент-менеджер",dept:"Маркетинг",subdept:"Контент",     email:"grigoriev@corp.ru", phone:"+7 915 678-90-12", inn:"785567890123" },
  { fio:"Воронова Светлана Алексеевна", date:"16.10.2024", status:"Отозван",     category:"SEO-специалист",dept:"Продажи",  subdept:"Онлайн",          email:"voronova@corp.ru",  phone:"+7 916 789-01-23", inn:"786678901234" },
  { fio:"Козлов Андрей Михайлович",     date:"25.12.2023", status:"Временный доступ",category:"Бизнес-аналитик",dept:"HR",   subdept:"Обучение",        email:"kozlov.a@corp.ru",  phone:"+7 917 890-12-34", inn:"787789012345" },
  { fio:"Лебедева Дарья Николаевна",    date:"02.02.2023", status:"Под наблюдением",category:"UX-исследователь",dept:"Продажи",subdept:"Стратегия",   email:"lebedeva@corp.ru",  phone:"+7 918 901-23-45", inn:"788890123456" },
  { fio:"Тарасов Иван Сергеевич",       date:"20.03.2022", status:"На стажировке",category:"Системный архитектор",dept:"Разработка",subdept:"Инфра",   email:"tarasov@corp.ru",   phone:"+7 919 012-34-56", inn:"789901234567" },
];

export const COLS_DEFAULT = [
  { id:'fio',      label:'ФИО',             w:'28%' },
  { id:'date',     label:'Дата',            w:'13%' },
  { id:'status',   label:'Статус',          w:'14%' },
  { id:'category', label:'Категория',       w:'18%' },
  { id:'dept',     label:'Подразделение',   w:'18%' },
  { id:'subdept',  label:'Отдел',           w:'16%', hiddenByDefault: true },
  { id:'email',    label:'Email',           w:'20%', hiddenByDefault: true },
  { id:'phone',    label:'Телефон',         w:'14%', hiddenByDefault: true },
  { id:'inn',      label:'ИНН',             w:'13%', hiddenByDefault: true },
];

export const STATUS_CLASS = {
  'Активен':'s-active', 'В отпуске':'s-vacation', 'Заблокирован':'s-blocked',
  'В командировке':'s-vacation', 'На больничном':'s-vacation', 'Удалённо':'s-active',
  'В ожидании подтверждения':'s-vacation', 'Приостановлен':'s-blocked', 'Архивирован':'s-blocked',
  'Тестовый режим':'s-vacation', 'На обучении':'s-active', 'Отозван':'s-blocked',
  'Временный доступ':'s-vacation', 'Под наблюдением':'s-vacation', 'На стажировке':'s-active',
};

export const PRESET_STATES = [
  {
    label: 'По умолчанию',
    desc:  'Чистый стол, без сортировок и фильтров',
  },
  {
    label: 'Панель сортировки',
    desc:  'Открыта, 2 условия сортировки',
  },
  {
    label: 'Активные фильтры',
    desc:  'Статус + Подразделение выбраны',
  },
  {
    label: 'Настройка колонок',
    desc:  'Панель управления колонками',
  },
  {
    label: 'Ошибки в данных',
    desc:  'Красные ячейки с проблемами',
  },
  {
    label: 'Состояния ячеек',
    desc:  'Ошибка, предупреждение, успех',
  },
  {
    label: 'Поиск',
    desc:  'Строка поиска над фильтрами',
  },
  {
    label: 'Empty state',
    desc:  'Нет записей по фильтру',
  },
  { label: 'Фильтр колонки',        desc: 'Чекбокс-дропдаун "Статус"' },
  { label: 'Пагинация',             desc: 'Постраничная навигация' },
  { label: 'Меню строки',           desc: '3-dot меню с действиями' },
  { label: 'Раскрытые строки',      desc: 'Клик по строке — детали внутри' },
  { label: 'Расширенные фильтры',   desc: 'Сайдбар с полями и значениями' },
  { label: 'Горизонтальный скролл', desc: 'Много колонок, sticky по краям' },
];
