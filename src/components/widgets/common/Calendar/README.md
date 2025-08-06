# API

## Calendar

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
|                      |                           |             |             |


## Компоненты заголовка календаря

### CalendarNav

#### Props

| Name                 | Type                      | Default     | Description |
| -------------------- | ------------------------- | ----------- | ----------- |
| style                | React.CSSProperties       | undefined   |             |
| className            | string                    | undefined   |             |
| isChevron            | boolean                   | false       | Показывает или скрывает иконку стрелки |

### CalendarPrev, CalendarNext

#### Props

| Name                 | Type                      | Default     | Description |
| -------------------- | ------------------------- | ----------- | ----------- |
| style                | React.CSSProperties       | undefined   |             |
| className            | string                    | undefined   |             |

### Подключение стилей

```CSS
@import "../../components/widgets/calendar/Calendar.module.scss";
```

### CSS переменные

Для гибкой настройки цветов календаря можно переопределить переменные цвета.\
**Цветовые переменные и значения по умолчанию:**

```CSS
  --cldr-color-accent: #ff3c00;
  --cldr-color-background: #ffffff;
  --cldr-color-text-header: #000000;
  --cldr-color-text-cell: #000000;
  --cldr-color-text-cell-selected: var(--cldr-color-accent);
  --cldr-color-text-outer-day: rgba(0, 0, 0, 0.3);
  --cldr-color-text-days-label: rgba(0, 0, 0, 0.3);
  --cldr-color-background-cell-selected: rgba(255, 60, 0, 0.2);
  --cldr-color-background-cell-hover: rgba(255, 60, 0, 0.2);

  --cldr-color-dark-accent: #ff3c00;
  --cldr-color-dark-background: #434343;
  --cldr-color-dark-text-header: #ffffff;
  --cldr-color-dark-text-cell: #ffffff;
  --cldr-color-dark-text-cell-selected: var(--cldr-color-dark-text-cell);
  --cldr-color-dark-text-outer-day: #767676;
  --cldr-color-dark-text-days-label: #767676;
  --cldr-color-dark-background-cell-selected: #d74a20;
  --cldr-color-dark-background-cell-hover: #d74a20;
```

Для настройки радиуса клеток календаря можно переопределить переменные радиуса.\
**Переменные радиуса клеток**

```CSS
  --cldr-day-border-radius: 50%;
  --cldr-month-border-radius: 100px;
  --cldr-year-border-radius: 100px;
```

> Важно переопределить переменные ПОСЛЕ импорта стилей календаря, иначе переменные не вступят в силу.

```CSS
  @import "../../components/widgets/calendar/Calendar.module.scss";
  --cldr-day-border-radius: 0;

  --cldr-color-accent: #0062ff;
  --cldr-color-dark-accent: #ff00d4;
```

### Basic example

```JSX
import React from 'react';
import Calendar from './widgets/calendar';

export default class MainContainer extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      date: new Date(),
    };
  }

  onDateChanged = (date) => {
    this.setState({ date });
  };

  render() {
    return (
      <main>
        <h3>{this.state.date.toString()}</h3>

        <div className="calendar-container">
          <Calendar
            value={this.state.date}
            onChange={this.onDateChanged}
          />
        </div>
      </main>
    );
  }
}
```
