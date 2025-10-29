function setSession(session){
    localStorage.setItem('session', JSON.stringify(session))
}


function getSession(){
    try {
        const session = localStorage.getItem('session');
        if(session){
            return JSON.parse(session);
        }
    } catch (error) {
        console.log(error);
    }
}


export { setSession, getSession }