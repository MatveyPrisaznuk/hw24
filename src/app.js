import { createItemsMarkup, createElementList, foods } from "./js/images";
const listRef = document.querySelector(".js__list");
listRef.innerHTML = createItemsMarkup(foods);
listRef.insertAdjacentHTML("afterbegin", createElementList(foods));

