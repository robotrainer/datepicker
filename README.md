# API

## DatePicker

#### Props

| Name                 | Type                      | Default     | Description |
| -------------------- | ------------------------- | ----------- | ----------- |
| value                | Date \| string            | undefined   | Выбранная дата по умолчанию. Если не указана, то выбранного значения не будет |
| onChange             | function                  | undefined   | (value: Date) => void Срабатывает при выборе даты|
| theme                | string \| 'light' \| 'dark' | 'light'     | Определяет вариант темы (светлая или тёмная) |
| locale               | string \| 'ru' \| 'en'      | 'ru'        | Задаёт язык календаря |
| showOuterDays        | boolean                   | false       | Показывать или скрывать дни из предыдущего и следующего месяцев |
| renderCalendarHeader | function \| JSX           | undefined   | Настраивает заголовок календаря. Можно использовать пользовательский JSX, а также встроенные компоненты заголовка календаря |
| view                 | string \| 'days' \| 'months' \| 'years' | undefined   | Определяет, какое представление календаря должно быть открыто. Не отключает навигацию |
| maxDetail            | string \| 'days' \| 'months' \| 'years' | 'days'      | Наиболее подробный вид, который должен видеть пользователь |
| minDetail            | string \| 'days' \| 'months' \| 'years' | 'years'     | Наименее подробный вид, который должен видеть пользователь |
| animationDuration    | number                    | 200         | Время выполнения анимации навигации в мс. |
| calendar             | boolean                   | true        | Показывает или скрывает календарь выбора даты |
| dateFormat           | string \| 'DD.MM.YYYY' \| 'DD-MM-YYYY' \| 'DD/MM/YYYY' | 'DD.MM.YYYY' | Формат отображаемой даты |
| time                 | boolean                   | false       | Показывает или скрывает выбор часов и минут |
| defaultTime          | string                    | undefined   | Выбранное время по умолчанию. Имеет строгий формат HH:mm (например, "01:42") |
| label                | string                    | undefined   | Определяет заголовок над полем ввода |
| placeholder          | string                    | 'Выберете дату..' | Определяет текст, отображаемый в поле ввода, когда он не имеет значения |
| showOnClick          | boolean                   | true        | Открывает компонент выбора даты при нажатии на поле ввода |
| showOnFocus          | boolean                   | true        | Открывает компонент выбора даты при фокусе поля ввода |
| isOpen               | boolean                   | false       | Указывает, открыт компонент выбора даты или нет. Используйте его вместе с событием onClose |
| onClose              | function                  | undefined   | (value: Date) => void Срабатывает при закрытии компонента выбора даты |
|                      |                           |             |             |

### CSS переменные

Для гибкой настройки цветов можно переопределить переменные цвета.\
**Цветовые переменные и значения по умолчанию:**

```CSS
 --date-picker-color-accent: #ff3c00;
  --date-picker-color-background: #ffffff;
  --date-picker-color-popup-background: var(--date-picker-color-background);
  --date-picker-color-text-header: #000000;
  --date-picker-color-text-cell: #000000;
  --date-picker-color-text-cell-selected: var(--date-picker-color-accent);
  --date-picker-color-text-outer-day: rgba(0, 0, 0, 0.3);
  --date-picker-color-text-days-label: rgba(0, 0, 0, 0.3);
  --date-picker-color-background-cell-selected: rgba(255, 60, 0, 0.2);
  --date-picker-color-background-cell-hover: rgba(255, 60, 0, 0.2);
  --date-picker-color-scroller-wheel-border: rgba(0, 0, 0, 0.3);
  --date-picker-color-button-border: #ededed;
  --date-picker-color-accept-button: #ff3c00;
  --date-picker-color-cancel-button: #ededed;
  --date-picker-color-accept-button-text: #ffffff;
  --date-picker-color-cancel-button-text: #000000;
  --date-picker-color-label-text: #000000;
  --date-picker-color-input-background: var(--date-picker-color-background);
  --date-picker-color-input-border: rgba(0, 0, 0, 0.3);
  --date-picker-color-input-text: #000000;
  --date-picker-color-input-caret: #000000;
  --date-picker-color-input-error: #ff3c00;
  --date-picker-color-input-focus: #434343;

  --date-picker-color-dark-accent: #ff3c00;
  --date-picker-color-dark-background: #434343;
  --date-picker-color-dark-popup-background: var(--date-picker-color-dark-background);
  --date-picker-color-dark-text-header: #ffffff;
  --date-picker-color-dark-text-cell: #ffffff;
  --date-picker-color-dark-text-cell-selected: var(--date-picker-color-dark-text-cell);
  --date-picker-color-dark-text-outer-day: #767676;
  --date-picker-color-dark-text-days-label: #767676;
  --date-picker-color-dark-background-cell-selected: #d74a20;
  --date-picker-color-dark-background-cell-hover: #d74a20;
  --date-picker-color-dark-scroller-wheel-border: #767676;
  --date-picker-color-dark-button-border: #434343;
  --date-picker-color-dark-accept-button: #ff3c00;
  --date-picker-color-dark-cancel-button: #ededed;
  --date-picker-color-dark-accept-button-text: #ffffff;
  --date-picker-color-dark-cancel-button-text: #000000;
  --date-picker-color-dark-label-text: #ffffff;
  --date-picker-color-dark-input-background: var(--date-picker-color-dark-background);
  --date-picker-color-dark-input-border: #767676;
  --date-picker-color-dark-input-text: #ffffff;
  --date-picker-color-dark-input-caret: #767676;
  --date-picker-color-dark-input-error: #ff3c00;
  --date-picker-color-dark-input-focus: #ffffff;
```

Для настройки радиусов элементов можно переопределить переменные радиуса.\
**Переменные радиуса клеток**

```CSS
  --date-picker-day-border-radius: 50%;
  --date-picker-month-border-radius: 100px;
  --date-picker-year-border-radius: 100px;
  --date-picker-input-border-radius: 8px;
```

> Важно переопределить переменные ПОСЛЕ импорта стилей календаря, иначе переменные не вступят в силу.

```CSS
body {
  @import "../../components/lkm/DatePicker.module.scss";
  --date-picker-day-border-radius: 0px;

  --date-picker-color-background: #ffffc0;

  --date-picker-color-dark-background: #48344e;
}
```

### Basic example

```JSX
import DatePicker from '@components/lkm/DatePicker';

export default function App() {
  const [date, setDate] = useState(null);

  return (
    <div>
      <DatePicker
        onChange={(value) => setDate(value)}
        time={true}
      />

      <p>{date && date.toString()}</p>
    </div>
  );
}

```

```JSX
import { useState } from 'react';

import DatePicker from '@components/lkm/DatePicker';

export default function App() {
  const [date, setDate] = useState(null);
  const [openPicker, setOpenPicker] = useState(false);

  const onShow = () => {
    setOpenPicker(true);
  };

  const onClose = () => {
    setOpenPicker(false);
  };

  return (
    <div>
      <DatePicker
        onChange={(value) => setDate(value)}
        time={true}
        isOpen={openPicker}
        onClose={onClose}
        showOnClick={false}
        showOnFocus={false}
      />

      <button onClick={onShow}>Show picker</button>

      <p>{date && date.toString()}</p>
    </div>
  );
}
```
