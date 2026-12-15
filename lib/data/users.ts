import type { User } from '@/lib/schemas'

import { Families } from './families'
import { familyTransactions } from './transactions'

// const children = [
//   'Нина', // Анастасия Черная
//   'Витя', // Анастасия Черная
//   'Ваня', // Светлана Еремеева
//   'Вера', // Светлана Еремеева
//   'Мира', // Орнелла Зубкова
//   'Мила', // Мария Легошина
//   'Миша', // Наташа Новицкая
//   'Анна', // Наташа Новицкая
//   'Кирилл', // Ольга Скворцова
//   'Агата', // Софья Гербер
//   'Эмик', // Мария И. Усарова
//   'Аврора', // Надежда Фадеева
//   'Варя', // Ксения Петрова
//   'Игорь', // Анастасия Маршева
//   'Эмма', // Александра Пименова
//   'Эмма', // Ольга Кириллова
//   'Аэлита', // Полина
// ]

// 12 july
// • Платон - 15 января (25 лет)
// • Вероника - 4 мая (25 лет)
// • Левон - 10 июня (7 лет)

// посчитаем баланс каждого пользователя, чтоб актуализировать для пользователй
const values: Record<string, number> = {}

for (const { family, value } of familyTransactions) {
  values[family] = (values[family] ?? 0) + value
}

export const users: User[] = [
  {
    id: 'anastasia.chernaya',
    name: 'Анастасия Черная',
    family: 'chernys',
    avatar: '/users/anastasia.chernaya.webp',
    birthdate: new Date(1900, 8, 14),
    contacts: {
      phone: '+79032816327',
      telegram: '@ChernayaAnastasia',
    },
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'svetlana.eremeeva',
    name: 'Светлана Еремеева',
    family: 'eremeevs',
    avatar: '/users/svetlana.eremeeva.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
    contacts: {
      phone: '+79165320136',
      telegram: '@svetlana_vl_eremeeva',
    },
  },
  {
    id: 'sang.kim',
    name: 'Санг Ким',
    family: 'trans',
    avatar: '/users/sang.kim.webp',
    birthdate: new Date(1900, 0, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
    contacts: {
      phone: '+79999999999',
    },
  },
  {
    id: 'jenya.tumanyan',
    name: 'Евгения Туманян',
    family: 'tumanyans',
    avatar: '/users/jenya.tumanyan.webp',
    birthdate: new Date(1900, 0, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
    contacts: {
      phone: '+79163105402',
      telegram: '@Jenya_Tum',
    },
  },
  {
    id: 'elena.gurskaya',
    name: 'Елена Гурская',
    family: 'gurskys',
    avatar: '/users/elena.gurskaya.webp',
    birthdate: new Date(1900, 0, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
    contacts: {
      telegram: '@elenasgurskaya',
    },
  },
  {
    id: 'natalia.kachalova',
    name: 'Наталия Качалова',
    family: 'kachalovs',
    avatar: '/users/natalia.kachalova.webp',
    birthdate: new Date(1111, 10, 11),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'ornella.zubkova',
    name: 'Орнелла Зубкова',
    family: 'yuzhakovs',
    avatar: '/users/ornella.zubkova.webp',
    birthdate: new Date(1987, 2, 16),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
    contacts: {
      phone: '+79057417608',
      telegram: '@OrnellaZubkova',
    },
  },
  {
    id: 'boris.yuzhakov',
    name: 'Борис Южаков',
    family: 'yuzhakovs',
    avatar: '/users/boris.yuzhakov.webp',
    birthdate: new Date(1986, 9, 29),
    role: 'admin',
    tags: new Set(['parents', 'mothers']),
    contacts: {
      phone: '+79250579756',
      telegram: '@codebor',
    },
  },
  {
    id: 'maria.legoshina',
    name: 'Мария Легошина',
    family: 'legoshins',
    avatar: '/users/maria.legoshina.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'natasha.novitskaya',
    name: 'Наташа Новицкая',
    family: 'novitskys',
    contacts: {
      telegram: '@ergerda',
      phone: '+79163173224',
    },
    avatar: '/users/natasha.novitskaya.webp',
    birthdate: new Date(1983, 1, 22),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'olga.skvortsova',
    name: 'Ольга Скворцова',
    family: 'skvortsovs',
    avatar: '/users/olga.skvortsova.webp',
    birthdate: new Date(1900, 0, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'sofya.gerber',
    name: 'Софья Гербер',
    family: 'gerbers',
    avatar: '/users/sofya.gerber.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'maria.usarova',
    name: 'Мария Усарова (Исакова)',
    family: 'usarovs',
    avatar: '/users/maria.usarova.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'nadezhda.fadeeva',
    name: 'Надежда Фадеева',
    family: 'fadeevs',
    avatar: '/users/nadezhda.fadeeva.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'gennady.fadeev',
    name: 'Геннадий Фадеев',
    family: 'fadeevs',
    avatar: '/users/gennady.fadeev.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['parents', 'fathers']),
  },
  {
    id: 'anastasia.marsheva',
    name: 'Анастасия Маршева',
    family: 'marshevs',
    avatar: '/users/anastasia.marsheva.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'ksenya.petrova',
    name: 'Ксения Петрова',
    family: 'petrovs',
    avatar: '/users/ksenya.petrova.webp',
    birthdate: new Date(1900, 1, 1),
    contacts: {
      phone: '+79104873947',
      telegram: '@Ksenya_Petrova_psy',
    },
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'denis.petrov',
    name: 'Денис Петров',
    family: 'petrovs',
    avatar: '/users/denis.petrov.webp',
    birthdate: new Date(1900, 4, 13),
    contacts: {
      phone: '+79169418739',
      telegram: '@petroff_denis',
    },
    role: 'user',
    tags: new Set(['parents', 'fathers']),
  },
  {
    id: 'polina.leonenko',
    name: 'Полина Леоненко',
    family: 'leonenkos',
    avatar: '/users/polina.leonenko.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'alexandra.pimenova',
    name: 'Александра Пименова',
    family: 'pimenovs',
    avatar: '/users/aleksandra.pimenova.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'olga.kirillova',
    name: 'Ольга Кириллова',
    family: 'kirillovs',
    avatar: '/users/olga.kirillova.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'natalya.m',
    name: 'Наталья М.',
    avatar: '/users/natalya.m.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'amira.h',
    name: 'Амира Х.',
    avatar: '/users/amira.h.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
  {
    id: 'veronika.zolotareva',
    name: 'Вероника Золотарёва',
    avatar: '/users/veronika.zolotareva.webp',
    birthdate: new Date(1900, 4, 4),
    role: 'user',
    tags: new Set(['parents', 'mothers']),
  },
]

const children: User[] = [
  {
    id: 'nina.chernaya',
    name: 'Нина',
    family: 'chernys',
    avatar: '/users/nina.chernaya.webp',
    birthdate: new Date(2020, 7, 18),
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
  {
    id: 'vitya.cherny',
    name: 'Витя',
    family: 'chernys',
    avatar: '/users/vitya.cherny.webp',
    birthdate: new Date(2018, 4, 29),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'ivan.eremeev',
    name: 'Иван Еремеев', // Еремеев Иван Владиславович
    family: 'eremeevs',
    avatar: '/users/ivan.eremeev.webp',
    birthdate: new Date(2018, 10, 26),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'vera.eremeeva',
    name: 'Вера Еремеева', // Еремеева Вера Владиславовна
    family: 'eremeevs',
    avatar: '/users/vera.eremeeva.webp',
    birthdate: new Date(2021, 5, 5),
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
  {
    id: 'meera.yuzhakova',
    name: 'Мира Южакова',
    family: 'yuzhakovs',
    avatar: '/users/meera.yuzhakova.webp',
    birthdate: new Date(2020, 10, 6),
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
  {
    id: 'quoc.anh.tran',
    name: 'Куок Ань Чан', // Бин
    family: 'trans',
    avatar: '/users/quoc.anh.tran.webp',
    birthdate: new Date(2020, 4, 22),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'grisha.tumanyan',
    name: 'Гриша',
    family: 'tumanyans',
    avatar: '/users/grisha.tumanyan.webp',
    birthdate: new Date(2024, 0, 1),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'levon.tumanyan',
    name: 'Левон',
    family: 'tumanyans',
    avatar: '/users/levon.tumanyan.webp',
    birthdate: new Date(2018, 0, 1),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'mila.legoshina',
    name: 'Мила Легошина', // Легошина Мила Дмитриевна
    family: 'legoshins',
    avatar: '/users/mila.legoshina.webp',
    birthdate: new Date(2020, 7, 19),
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
  {
    id: 'misha.novitskiy',
    name: 'Михаил Новицкий', // Новицкий Михаил Валерьевич
    family: 'novitskys',
    avatar: '/users/misha.novitskiy.webp',
    birthdate: new Date(2020, 9, 20),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'anna.novitskaya',
    name: 'Анна Новицкая', // Новицкая Анна Валерьевна
    family: 'novitskys',
    avatar: '/users/anna.novitskaya.webp',
    birthdate: new Date(2017, 9, 22),
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
  {
    id: 'kirill.skvortsov',
    name: 'Кирилл Скворцов', // Скворцов Кирилл Алексеевич
    family: 'skvortsovs',
    avatar: '/users/kirill.skvortsov.webp',
    birthdate: new Date(2021, 5, 13),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'fedya.skvortsov',
    name: 'Кирилл Скворцов', // Скворцов Федя Алексеевич
    family: 'skvortsovs',
    avatar: '/users/fedya.skvortsov.webp',
    birthdate: new Date(2000, 1, 1),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'agata.gerber',
    name: 'Агата Гербер', // Гербер Агата Денисовна
    family: 'gerbers',
    avatar: '/users/agata.gerber.webp',
    birthdate: new Date(2019, 5, 20),
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
  {
    id: 'platon.gerber',
    name: 'Платон Гербер', // Гербер Платон Денисович
    family: 'gerbers',
    avatar: '/users/platon.gerber.webp',
    birthdate: new Date(201, 11, 2),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'miroslava.gerber',
    name: 'Мирослава', // Мирослава (племянница Сони)
    family: 'gerbers',
    avatar: '/users/miroslava.gerber.webp',
    birthdate: new Date(201, 11, 2),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'emil.usarov',
    name: 'Эмиль Усаров', // Усаров Эмиль Джамалович
    family: 'usarovs',
    avatar: '/users/emil.usarov.webp',
    birthdate: new Date(2018, 11, 8),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'aurora.fadeeva',
    name: 'Аврора Фадеева', // Фадеева Аврора Геннадьевна
    family: 'fadeevs',
    avatar: '/users/aurora.fadeeva.webp',
    birthdate: new Date(2021, 5, 19),
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
  {
    id: 'marusya.fadeeva',
    name: 'Маруся',
    family: 'fadeevs',
    avatar: '/users/marusya.fadeeva.webp',
    birthdate: new Date(1900, 1, 1),
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
  {
    id: 'varya.petrova',
    name: 'Варвара', // Петрова Варвара Денисовна
    family: 'petrovs',
    avatar: '/users/varya.petrova.webp',
    birthdate: new Date(2019, 5, 26),
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
  {
    id: 'igor.marshev',
    name: 'Игорь Маршев', // Маршев Игорь Евгеньевич
    family: 'marshevs',
    avatar: '/users/igor.marshev.webp',
    birthdate: new Date(2021, 1, 2),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'emilia.pimenova',
    name: 'Эмилия Пименова', // Пименова Эмилия Данииловна
    family: 'pimenovs',
    avatar: '/users/emilia.pimenova.webp',
    birthdate: new Date(2020, 10, 16),
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
  {
    id: 'emma.kirillova',
    name: 'Эмма Кириллова', // Кириллова Эмма Павловна
    family: 'kirillovs',
    avatar: '/users/emma.kirillova.webp',
    birthdate: new Date(2021, 0, 31),
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
  {
    id: 'aellita.leonenko',
    name: 'Аэлита Леоненко', // Леоненко Аэлита Вадимовна
    family: 'leonenkos',
    avatar: '/users/aellita.leonenko.webp',
    birthdate: new Date(2021, 11, 31),
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
  {
    id: 'boris.gurskiy',
    name: 'Борис Гурский',
    family: 'gurskys',
    avatar: '/users/boris.gurskiy.webp',
    birthdate: new Date(1900, 0, 1),
    role: 'user',
    tags: new Set(['children', 'sons']),
  },
  {
    id: 'kristina.kachalova',
    name: 'Кристина Качалова',
    family: 'kachalovs',
    avatar: '/users/kristina.kachalova.webp',
    birthdate: new Date(2020, 7, 6), // 06.08.20
    role: 'user',
    tags: new Set(['children', 'daughters']),
  },
]

users.push(...children)

const usersDic = users.reduce(
  (acc, user) => {
    acc[user.id] = user
    return acc
  },
  {} as Record<string, User>
)

const f = new Families()
const families = f.update_values(values)
const familiesDic = f.dic()

export { families, familiesDic, usersDic }
