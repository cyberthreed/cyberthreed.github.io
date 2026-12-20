<div align="center">

# ୨୧ cyber's links ୨୧

### soft things, strange things, pretty things.

**A lace-and-pearls link page with one easy file that holds every link.**

![made of lace](https://img.shields.io/badge/made_of-lace_%26_pearls-F3EEE7?style=for-the-badge&labelColor=A89A8C)
![no build step](https://img.shields.io/badge/build_step-none-C6B6F3?style=for-the-badge&labelColor=202842)
![edit one file](https://img.shields.io/badge/edit-links.txt-AED8F5?style=for-the-badge&labelColor=202842)
![personal](https://img.shields.io/badge/for-me_♡-A8E8DC?style=for-the-badge&labelColor=202842)

*A little personal corner from [CyberStudios™](https://github.com/CyberStudiosTM).*

[what's inside](#-whats-inside) · [changing links](#-01--changing-your-links) · [trying it](#-02--trying-it-on-your-computer) · [putting it online](#-03--putting-it-online)

</div>

---

<div align="center">

**All white. Never boring.**

</div>

---

## ◇ meet the page

Carrd was cute until it wasn't enough. This one is ours: an all-white, dolly, vintage, coquette page made of lace, satin and pearls, with little toys hidden in it.

No Carrd. No monthly plan. No digging through code to change a link.

**Just one text file, and a page that dresses itself from it.**

---

## ✧ what's inside

| | piece | what it does |
|---|---|---|
| 🪞 | **pearl cameo** | your photo in an oval frame with a ring of pearls. tap it for sparkles |
| ✨ | **gold tiles** | three side-by-side tiles up top: portfolio, cyberstudios wiki, github |
| 🎀 | **find me here** | lace-edged buttons. on hover, lace trim unrolls along the top and bottom |
| 🫧 | **pearl icons** | a row of round pearl buttons for your socials |
| 💌 | **pop-ups** | a link can open a little lace pop-up instead, like "which blog?" or "which instagram?" |
| 🗄️ | **lace drawers** | everything else, sorted into drawers that slide open one at a time |
| 🔍 | **search** | "looking for something?" filters every drawer as you type |
| ✉️ | **love letter** | a sealed envelope. tap it and a note slides out |
| 🎶 | **music box** | wind the key and it spins. silent for now |
| 🤍 | **ribbon tint** | visitors can switch the ribbons to pure white, a whisper of blue or a whisper of lilac. it remembers their pick |

> **୨୧ A LITTLE NOTE:** people who turn on "reduce motion" on their phone or computer get a still page: no drifting pearls, no wiggles.

---

## 🎀 01 / changing your links

Everything lives in **`links.txt`**. Open it in Notepad, change it, save. That's it.

- a line in `[brackets]` starts a section
- every link is one line, with its parts split by `|`
- the last part can be a note: `coming soon`, `link needed` or `new`
- a link with no address yet gets `#`
- lines starting with `//` are notes to yourself and never show up

### the sections

| section | each line is |
|---|---|
| `[profile]` | `name:` · `tagline:` · `photo:` · `letter:` (use `\n` for a new line) |
| `[gold tiles]` | `title \| tap-to line \| link \| note` |
| `[find me here]` | `title \| link \| note` |
| `[icons]` | `name \| icon \| link` |
| `[popup blog]` | first line `title \| little line`, then `name \| icon \| link \| side note` |
| `[drawer my projects]` | `name \| icon \| link \| note` |

### making a button open a pop-up

```
newest blog post | popup: blog
```

`popup: blog` opens the section called `[popup blog]`. Make as many pop-ups as you like.

### adding a drawer

```
[drawer cute finds]
my etsy favorites | heart | https://…
```

Drawers show up in the order they're written in the file.

### icons

Icons come from [Tabler Icons](https://tabler.io/icons). Use the name without `ti-`, for example `brand-github`, `brand-instagram`, `gift`, `music`, `coffee`, `palette`.

### your photo

Put your picture next to `links.txt` as `photo.jpg` and write `photo: photo.jpg` in `[profile]`.

---

## 🌱 02 / trying it on your computer

The page reads `links.txt`, so it needs a tiny local server (double-clicking `index.html` won't load the links):

```
python -m http.server 5192
```

Then open `http://localhost:5192`.

---

## ☁️ 03 / putting it online

It's just files, so any free static host works: GitHub Pages, Netlify or Cloudflare Pages. This repo is already set up for GitHub Pages: push a change and the page updates by itself. Changing a link later is still just editing `links.txt`.

> **Note:** live at **https://cyberthreed.github.io** ♡

---

## ✧ files

| file | what it is |
|---|---|
| 📄 `links.txt` | every link, the name, tagline and letter. **the only file you need to touch** |
| 🧵 `index.html` | the page itself |
| 🎨 `style.css` | lace, satin, pearls |
| ✨ `app.js` | reads `links.txt` and makes the toys work |
| 🎀 `bow.svg` | the little bow in the browser tab |

---

<div align="center">

### ✿ Made in Cyberspace

*somewhere between a daydream and a computer screen.*

**soft things. strange things. pretty things.**

♡ CyberStudios™ · 2026 ♡

*tie a ribbon on your way out.* 🎀

</div>
