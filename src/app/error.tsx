"use client"

function error({error, reset} : {error: Error, reset: () => void}) {
    return (
        <div className="flex flex-col gap-4 mt-20 justify-center items-center">
            <h2>Something went wrong!</h2>
            <p>{error.message}</p>
            <button onClick={()=>reset()} className="bg-primary px-6 py-3">Try again</button>
        </div>
    )
}

export default error
