// F3. Live vs Static Collections

// Feature                | getElementsBy...          | querySelectorAll()
// -----------------------|---------------------------|---------------------------
// Returns                | HTMLCollection            | NodeList
// Updates automatically  | Yes (Live)                | No (Static snapshot)
// Has forEach()          | No (convert it first)     | Yes

el.matches(".box");     // does el match this selector? true/false
el.closest(".card");    // nearest ancestor (or itself) that matches
el.contains(other);     // is `other` inside el?