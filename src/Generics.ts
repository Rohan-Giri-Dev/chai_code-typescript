// These are templates just like interface
// But it makes code resulabitly easier

function wrapInArray<T>(item: T): T[]{
    return [item]
}

wrapInArray("masala")
wrapInArray(42)
wrapInArray({flavour: "Ginger"})

function pair<A,B> (a: A, b: B): [A,B] {
    return [a,b]
}


// genreic interface

interface Box<T>{
    content: T
}

const numberBox: Box<number> = {content: 10}
const numberBoxCup: Box<string> = {content: "10"}