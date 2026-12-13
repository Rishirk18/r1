//named export, import

let company="QTREE"

function get()
{
    return company.toLowerCase()
}

function set(value)
{
    company=value
}

//named export
export{company, get, set}