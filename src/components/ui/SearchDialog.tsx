'use client';

import { useRouter } from 'next/navigation';
import { Searchbar } from '../Searchbar';

export default function SearchComponent(props: any) {
    const router = useRouter();

    const handleSearchClick = () => {
        router.push('https://app.proclogic.be/search');
    };

    return (
        <Searchbar
            type="search"
            placeholder={props.searchTerm || "Zoek aanbestedingen"}
            readOnly
            className="transition-all hover:border-astral-300 focus:border-astral-400 cursor-pointer dark:hover:border-astral-700 dark:focus:border-astral-600"
            onClick={handleSearchClick}
        />
    );
}