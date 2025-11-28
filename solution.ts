const formatValue = (value: unknown) => {
    if(typeof value === "string") {
        const result = value.toUpperCase();
        return result;
    }
    else if(typeof value === "number") {
        const result = value * 10;
        return result
    }
    else if(typeof value === "boolean") {
        return !value;
    }
}
const result= formatValue("Nawaz");




