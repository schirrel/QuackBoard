

export const useHighlight = () => {
    const legacyHighlightFallback = {
        apply(el: ShallowRef, search: string, text: string) {
            if (!search) {
                return text;
            }

            const startHighlight = text.toLowerCase().indexOf(search.toLowerCase());
            if (startHighlight > -1) {
                const endHighlight = startHighlight + search.length;
                const stringparts = [];
                if (startHighlight > 1) {
                    stringparts.push(text.substring(0, startHighlight))
                }
                const hightlightText = text.substring(startHighlight, endHighlight)
                stringparts.push(`<span class="highlight">${hightlightText}</span>`)
                if (endHighlight < text.length) {
                    stringparts.push(text.substring(endHighlight))
                }

                const HighlightedHtml = stringparts.join('');
                el.value.innerHTML = HighlightedHtml;
            }
        },
        clear() {

            [...document.querySelectorAll(".highlight")].forEach((highlighted: Element) => {
                if (highlighted.parentElement) {
                    highlighted.parentElement.innerHTML = highlighted.parentElement.innerText
                }
            })
        }
    }

    return {
        apply(el: ShallowRef, search: string, text: string) {
            try {
                if (!search || !el.value) {
                    return;
                }

                const startPost = text.toLowerCase().indexOf(search.toLowerCase());
                if (startPost === -1) {
                    return
                }
                const endPost = startPost + search.length
                const range = new Range();
                range.setStart(el.value.firstChild, startPost);
                range.setEnd(el.value.firstChild, endPost);
                if (CSS.highlights.has("search-results")) {
                    CSS.highlights.get("search-results")?.add(range);
                    return;
                }
                const searchResultsHighlight = new Highlight(range);
                CSS.highlights.set("search-results", searchResultsHighlight);
            } catch (e) {
                console.warn('CSS Highlight API não suportada');
                console.warn(e);
                legacyHighlightFallback.apply(el, search, text)

            }
        },
        clear() {
            try {
                CSS.highlights.clear();
            } catch (error) {
                console.warn('CSS Highlight API não suportada');
                console.warn(error);
                legacyHighlightFallback.clear()
            }
        }
    }
}
