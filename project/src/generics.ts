function wrapInArray<T>(item : T): T[] {
    return [item]
}

wrapInArray('masala')
wrapInArray(45)
wrapInArray({flavor : "ginger"})

function pair<A, B>(a: A, b: B): [A, B] {
    return [a, b]
}