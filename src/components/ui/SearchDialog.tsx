'use client';

import { Button } from '@/components/Button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/Dialog';
import { Input } from '@/components/Input';
import { Label } from '@/components/Label';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/Select';
import { RiCloseLine } from '@remixicon/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Searchbar } from '../Searchbar';
import { Switch } from '../Switch';

const REGIONS = ['Oost-Vlaanderen', 'West-Vlaanderen', 'Antwerpen', 'Limburg', 'Brussel', 'Vlaams-Brabant', 'Waals-Brabant', 'Henegouwen', 'Luik', 'Luxemburg', 'Namen'];
const SECTORS = ['Bouw', 'Farmaceutica', 'IT', 'Consulting', 'Energie', 'Transport'];

export default function SearchDialog(props: any) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
    const [selectedSector, setSelectedSector] = useState<string | null>(null);
    const [onlyActive, setOnlyActive] = useState(true); // Nieuwe state voor de switch
    const router = useRouter();

    const handleSubmit = (e: any) => {
        e.preventDefault();
        const queryParams = new URLSearchParams();
        if (searchTerm) queryParams.set('q', searchTerm);
        if (selectedRegion) queryParams.set('region', selectedRegion);
        if (selectedSector) queryParams.set('sector', selectedSector);
        if (!onlyActive) queryParams.set('active', 'false'); // Alleen toevoegen als de switch UIT staat

        router.push(`https://app.proclogic.be/search}?${queryParams.toString()}`);
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Searchbar
                    type="search"
                    placeholder={props.searchTerm || "Zoek aanbestedingen"}
                    readOnly
                />
            </DialogTrigger>
            <DialogContent className="max-w-md">
                <DialogClose asChild>
                    <Button
                        className="absolute right-3 top-3 p-2 !text-gray-400 hover:text-gray-500 dark:!text-gray-600 hover:dark:text-gray-500"
                        variant="ghost"
                    >
                        <RiCloseLine className="size-5 shrink-0" />
                    </Button>
                </DialogClose>
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Zoek aanbestedingen</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-6">
                        <div>
                            <Label htmlFor="search-term" className="font-medium block mb-2 pl-1 pb-1">
                                Zoekterm (optioneel)
                            </Label>
                            <Input
                                type="text"
                                id="search-term"
                                name="search-term"
                                placeholder="Vul een zoekterm in of laat leeg"
                                className="w-full"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="region" className="font-medium block mb-2 pl-1 pb-1">Regio (optioneel)</Label>
                            <Select value={selectedRegion || ''} onValueChange={(value) => setSelectedRegion(value || null)}>
                                <SelectTrigger className="w-full">{selectedRegion || "Selecteer een regio"}</SelectTrigger>
                                <SelectContent>
                                    {REGIONS.map(region => (
                                        <SelectItem key={region} value={region}>{region}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="sector" className="font-medium block mb-2 pl-1 pb-1">Sector (optioneel)</Label>
                            <Select value={selectedSector || ''} onValueChange={(value) => setSelectedSector(value || null)}>
                                <SelectTrigger className="w-full">{selectedSector || "Selecteer een sector"}</SelectTrigger>
                                <SelectContent>
                                    {SECTORS.map(sector => (
                                        <SelectItem key={sector} value={sector}>{sector}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="mt-6 border-t pt-6">
                        <div className="flex items-center space-x-3">
                            <Switch
                                id="enable-private-workspace"
                                aria-describedby="enable-description"
                                name="enable-private-workspace"
                                checked={onlyActive}
                                onCheckedChange={setOnlyActive}
                            />
                            <Label
                                htmlFor="enable-private-workspace"
                                className="font-medium"
                            >
                                Laat enkel actieve aanbestedingen zien
                            </Label>
                        </div>
                    </div>
                    <Button type="submit" className="mt-6 w-full">
                        Zoek nu
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
