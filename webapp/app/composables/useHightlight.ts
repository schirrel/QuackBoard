

export const useHightlight = () => {
    const legacyHightlightFallback =  (el: ShallowRef, search: string, text: string) => {
        if (!search) {
            return text;
        }
        
        const startHightlight = text.indexOf(search);
        if (startHightlight > -1) {
            const stringparts =  text.split(search);
            const first = stringparts.shift();
            el.value.innetHTML =  `${first}<span class="hightlight">${search}</span>${stringparts.join('')}`;
        }
    }

    return (el: ShallowRef, search: string, text: string) => {
        try {
            if (!search || !el.value) {
                return;
            }

            const startPost = text.toLowerCase().indexOf(search.toLowerCase());
            if (startPost === -1) {
                return
            }
            const endPost = startPost+search.length
            const range = new Range();
            range.setStart(el.value.firstChild, startPost);
            range.setEnd(el.value.firstChild, endPost);
            if ( CSS.highlights.has("search-results")) {
                  CSS.highlights.get("search-results")?.add(range);
                  return;
            }
            const searchResultsHighlight = new Highlight(range);
            CSS.highlights.set("search-results",searchResultsHighlight);
        } catch (e) {
            console.warn('CSS Highlight API não suportada');
            console.warn(e);
            legacyHightlightFallback(el, search, text)

        }
    }
}
