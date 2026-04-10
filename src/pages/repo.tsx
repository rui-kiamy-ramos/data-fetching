import {useParams} from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { type Repository } from './repos';

export function Repo() {

    const params = useParams();
    const currentRepository = params ['*'] as string;

    const queryClient = useQueryClient();

    async function handleChangeRepositoryDescription() {
        // await queryClient.invalidateQueries( {queryKey: ['repos']} )
        const previousRepos = queryClient.getQueryData<Repository[]>( ['repos'] )
        
        if (previousRepos) {
            const nextRepos = previousRepos.map(repo => {
                if (repo.full_name === currentRepository) {
                    return{ ...repo, description: 'Testando'}
                } else {
                    return repo
                }
            });

            queryClient.setQueryData(['repos'], nextRepos);
        }
    }

    return (
        <div>
            <h1>{currentRepository}</h1>
            <button onClick={handleChangeRepositoryDescription}>Alterar descricao</button>
        </div>
    )
}