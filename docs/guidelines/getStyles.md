# `getStyles` --- утилита для сборки `className` по условиям

`getStyles` помогает удобно собирать строку классов для
React-компонентов, когда часть классов включается/выключается по
условиям (моды), а часть приходит списком (additional).

---

## Сигнатура

``` js
export const getStyles = (style, mods, additional) => {
  const modeStyle = Object.entries(mods)
    .filter(([_, value]) => Boolean(value))
    .map(([key]) => key);

  return [style, ...modeStyle, ...additional].join(" ");
};
```

---

## Параметры

### `style: string`

Базовый (обязательный) класс. Обычно это корневой класс компонента.

Пример:

``` js
styles.flex
```

### `mods: Record<string, any>`

Объект "модов" --- классы, которые нужно добавить **только если значение
truthy**.

Ключ --- это строка класса, значение --- условие:

``` js
const mods = {
  [styles.fullWidth]: fullWidth,
  [styles.wrap]: wrap,
};
```

Правило: в итоговую строку попадут только те ключи, у которых значение
приводится к `true`.

### `additional: Array<string>`

Список дополнительных классов (часто из маппинга пропсов).


``` js
const additional = [
  justifyClasses[justify],
  alignClasses[align],
  directionClasses[direction],
  gap && styles[mapGap[gap]],
  className,
];
```

---

## Пример использования в Stack

``` jsx
<Tag
  ref={ref}
  className={getStyles(styles.flex, mode, additional)}
  {...otherProps}
>
  {children}
</Tag>
```

---

## Пример результата

``` jsx
<Stack direction="row" justify="between" align="center" gap={16} wrap />
```

Результат:

    flex wrap justifyBetween alignCenter directionRow gap16

---
