# character-pages

## API

    https://rickandmortyapi.com/api/character?page=

## How paging works

1. What does ?page= in the URL do?
   `?page=` says which page is sent. It allows the page to identify or 'remember' the page it is on.

2. What does your page variable do when someone clicks Next?
   It calls nextPage fuction, which adds 1 to page, ( page = page + 1;)
   then calls loadPage() to the next page.

3. How does your code know there are 42 pages, and how do your buttons stop at the ends?
   We requested the data count at server `rickandmortyapi.com` which returned the number of characters (images)
   and the number of pages... we decided 20 per page was a good number of images to display per page then used`Math.ceil(data.info.count / 20). We disabled the "next" button when the last page is reached, and disabled the "previous" button when at the first page.

## Live site : https://developin-jrc.github.io/character-pages/

## GitHub Pages: https://github.com/Developin-JRC/character-pages.git
