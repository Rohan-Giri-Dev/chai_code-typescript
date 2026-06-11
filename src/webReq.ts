import axios ,{AxiosResponse} from 'axios'

interface Todo {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

const fetchData = async() =>{
    try {
        const response: AxiosResponse<Todo> = await axios.get('https://jsonplaceholder.typicode.com/todos/1')
        console.log('Todo', response.data);
        
    } catch (error: any) {
        // console.log(error.message);
        if(axios.isAxiosError(error)){
            console.log('Axios error: ', error.message);
            if(error.response){
                console.log(error.response.status);
                
            }
            
        }
        
    }
}