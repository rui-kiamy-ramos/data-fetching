
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
// import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export type Repository = {
  full_name: string;
  description: string;
}

export function Repos() {
    const { data, isFetching } = useQuery<Repository[]>({
    queryKey: ['repos'], 
    queryFn: async () => {
    const response = await axios.get('https://api.github.com/users/rui-kiamy-ramos/repos');

    return response.data;
    },
    staleTime: 1000 * 60 // 1minuto
}
)
  // const { data: repositories, isFetching } = useFetch<Repository[]>('/users/rui-kiamy-ramos/repos')

  return (
      <ul>
        {isFetching && <p>Carregando...</p>}

        {data?.map(repo => {
          return(
            <li key={repo.full_name}>
              <Link to={`repos/${repo.full_name}`}>{repo.full_name}</Link>
              <p>{repo.description}</p>
            </li>
          )
        }
        )}
      </ul>
  )
};