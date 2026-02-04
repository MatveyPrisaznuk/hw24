let e=[{name:"Борщ український",category:"Перші страви",calories:250,ingredients:["буряк","капуста","картопля","морква","м'ясо","сметана"],price:120},{name:"Вареники з картоплею",category:"Основні страви",calories:300,ingredients:["борошно","картопля","цибуля","масло"],price:90},{name:"Салат Цезар",category:"Салати",calories:220,ingredients:["курка","салат","сир пармезан","сухарики","соус Цезар"],price:150},{name:"Піцца Маргарита",category:"Піцца",calories:280,ingredients:["тісто","помідори","моцарела","базилік"],price:180},{name:"Каша вівсяна з фруктами",category:"Сніданок",calories:190,ingredients:["вівсянка","молоко","банан","яблуко","мед"],price:85},{name:"Шашлик зі свинини",category:"М’ясні страви",calories:400,ingredients:["свинина","цибуля","спеції","соус"],price:200},{name:"Морозиво пломбір",category:"Десерт",calories:180,ingredients:["молоко","цукор","вершки","ваніль"],price:60},{name:"Смузі з ягід",category:"Напої",calories:130,ingredients:["полуниця","чорниця","йогурт","мед"],price:75},{name:"Олів’є",category:"Салати",calories:260,ingredients:["картопля","морква","ковбаса","яйця","горошок","майонез"],price:110},{name:"Кава латте",category:"Напої",calories:120,ingredients:["еспресо","молоко","цукор"],price:65}],i=document.querySelector(".js__list");i.innerHTML=e.map(({name:e,category:i,price:r})=>`<li>
  <h2>\u{41D}\u{430}\u{437}\u{432}\u{430}: ${e}</h2>
  <p>\u{41A}\u{430}\u{442}\u{435}\u{433}\u{43E}\u{440}\u{456}\u{44F}: ${i}</p>
  <span>\u{426}\u{456}\u{43D}\u{430}: ${r}</span>
  </li>`),i.insertAdjacentHTML("afterbegin",e.map(({name:e,category:i,calories:r,price:a})=>`<li>
    <h2>\u{41D}\u{430}\u{437}\u{432}\u{430}: ${e}</h2>
    <p>\u{41A}\u{430}\u{442}\u{435}\u{433}\u{43E}\u{440}\u{456}\u{44F}: ${i}</p>
    <span>\u{426}\u{456}\u{43D}\u{430}: ${a}</span>
    <span>\u{41A}\u{430}\u{43B}\u{43E}\u{440}\u{456}\u{457}: ${r}</span>
    </li>`).join(""));
//# sourceMappingURL=hw24.c226906b.js.map
