const images = [
  {
    preview:
      './photo/syljanka/s001.jfif',
      description: 'Силянка з якісного чеського бісеру Presioza',
      title: 'Полісся',
      type: 'Силянка',
      price: '800 грн',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg']
  },
  {
    preview:
      './photo/syljanka/s002.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      title: 'Полісся',
      type: 'Силянка',
      price: '1800 грн',
    addPhoto: [ './photo/syljanka/s018.jpg']
  },
  {
    preview:
     './photo/syljanka/s001.jfif',
      description: 'Силянка з якісного чеського бісеру Presioza',
      title: 'Полісся',
      type: 'Силянка',
      price: '750 грн',
  },
  {
    preview:
      './photo/syljanka/s004.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      title: 'широка біла',
      type: 'Силянка',
      price: '2000 грн',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg']
},
  {
    preview:
      './photo/syljanka/s005.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      title: 'широка мокрий асфальт',
      type: 'Силянка',
      price: '1000 грн',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg']
},
  {
    preview:
      './photo/syljanka/s006.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      price: '1000 грн',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg']
  },
  {
    preview:
      './photo/syljanka/s007.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg'] 
  },
  {
    preview:
      './photo/syljanka/s008.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg']      
  },
  {
    preview:
      './photo/syljanka/s009.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg']
  },
  {
    preview:
      './photo/syljanka/s010.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg']
  },
  {
    preview:
      './photo/syljanka/s011.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ './photo/syljanka/s021.jpg']
  },
  {
    preview:
      './photo/syljanka/s012.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg']
  },
  {
    preview:
      './photo/syljanka/s013.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg', './photo/syljanka/s019.jpg']
  },
  {
    preview:
      './photo/syljanka/s014.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg']
  },
  {
    preview:
      './photo/syljanka/s015.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ './photo/syljanka/s021.jpg']
  },
  {
    preview:
      './photo/syljanka/s016.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
  },
  {
    preview:
      './photo/syljanka/s017.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg']
  },
  {
    preview:
      './photo/syljanka/s018.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ './photo/syljanka/s021.jpg', './photo/syljanka/s022.jpg',  './photo/syljanka/s020.jpg']
  },
  {
    preview:
      './photo/syljanka/s019.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
  },
  {
    preview:
      './photo/syljanka/s020.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ './photo/syljanka/s021.jpg']
  },
];

const gall = document.querySelector(".gallery");
const modal = document.querySelector(".custom-modal")
const myModal = modal.querySelector(".my-modal")
const overlay = document.getElementById('overlay');

gall.insertAdjacentHTML("beforeend", createGall(images));

function createGall(arr) {
  return arr.map(image => `
    <li class="gallery-item"
      data-type="${image.type ?? 'Прикраса'}"
        data-title="${image.title ?? 'х/з'}"
        data-price="${image.price ?? 'за домовленістю'}"
        data-description="${image.description ?? 'None'}"
        data-id="${image.preview}"
      >
        <a class="gallery-link" href="${image.preview}">
        <img
          class="gallery-image"
          src="${image.preview}"
          data-source="${image.preview}"
          alt="${image.description ?? 'None'}"
        />
      </a>
      <h2 class="title-gal">${image.type ?? ''}  ${image.title ?? ''}</h2>
    </li>
  `).join("");
}

modal.addEventListener("click", (event) => {
    if(!event.target.classList.contains("close")) {
        return;
    }
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
    modal.classList.replace("visible", "hidden");
    myModal.innerHTML = ""
})

gall.addEventListener("click", (event) => {
    event.preventDefault();
    if (event.target.nodeName !== "IMG") return;

    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    modal.classList.replace("hidden", "visible")

    const parent = event.target.closest(".gallery-item");
    const previewImg = parent.dataset.id;
    const product = images.find(item => item.preview === previewImg);

    let markup;
    console.log(product);
    if(product.addPhoto) {
            markup = `
                <div style="--swiper-navigation-color: #fff; --swiper-pagination-color: #fff" class="swiper mySwiper2">
                    <div class="swiper-wrapper">
                        ${product.addPhoto.map(item => {
                            return (`<div class="swiper-slide"><img src="${item}"/></div>`)
                        })}
                    </div>
                    <div class="swiper-button-next"></div>
                    <div class="swiper-button-prev"></div>
                </div>
                <div thumbsSlider="" class="swiper mySwiper">
                    <div class="swiper-wrapper">
                       ${product.addPhoto.map(item => {
                            return (`<div class="swiper-slide"><img src="${item}"/></div>`)
                        })}
                    </div>
                </div>`
    } else {
        markup = `
            <img
                class="gallery-image"
                src="${product.preview}"
                alt="${product.description ?? 'None'}"
            />
        `
    }

    myModal.insertAdjacentHTML("beforeend", markup)

    var swiper = new Swiper(".mySwiper", {
        loop: false,
        spaceBetween: 10,
        slidesPerView: 4,
        freeMode: true,
        watchSlidesProgress: true,
        observer: true,
        observeParents: true,
    });
        
    var swiper2 = new Swiper(".mySwiper2", {
        loop: true,
        slidesPerView: 1,
        centeredSlides: false,
        slidesOffsetBefore: 0,
        spaceBetween: 10,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        thumbs: {
            swiper: swiper,
        },
        observer: true,
        observeParents: true,
    });
})

