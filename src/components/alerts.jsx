export default function Alert({message, type, isActive}){

    if(!isActive){
        return null
    }

    if(type === "danger"){
        return (
            <div className="border bg-red-400 color-white border-red-600 text-center text-red-950 p-2 mb-1 rounded-md" role="alert">
                {message}
            </div>
        )
    }

    return (
        <div className="border bg-green-400 color-white border-green-600 text-center text-green-950 p-2 mb-1 rounded-md" role="alert">
            {message}
        </div>
    )
}

