/* Формирует объект данных для Service */

export function buildServiceFormData(data, lang) {

  return {
    title: data.title ?? "",
    price: data.price ?? "",
    content: data.content ?? "",
    lang: (lang ?? "en").split('-')[0],
  };
}