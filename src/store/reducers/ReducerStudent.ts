const initialState={
    users:[
        {
            id:1,
            name:"Minh Thu"
        },
        {
            id:2,
            name:"Minh Huyền"
        },
        {
            id:3,
            name:"Thành Đạt"
        }
    ],

}
export const reducerStudent=(state=initialState,acction:any)=>{
    switch (acction.type) {
        case "ADD":
            
            return state
        case "EDIT":
            
            return state
        case "DELETE":
            
            return state
        
        default:
           return state
    }
}