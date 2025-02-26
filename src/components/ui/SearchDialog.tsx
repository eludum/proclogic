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
import { RiArrowRightLine, RiBuildingLine, RiCloseLine, RiFilter2Line, RiMapPinLine, RiSearchLine } from '@remixicon/react';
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
    const [onlyActive, setOnlyActive] = useState(true);
    const router = useRouter();

    const handleSubmit = (e: any) => {
        e.preventDefault();
        const queryParams = new URLSearchParams();
        if (searchTerm) queryParams.set('q', searchTerm);
        if (selectedRegion) queryParams.set('region', selectedRegion);
        if (selectedSector) queryParams.set('sector', selectedSector);
        if (!onlyActive) queryParams.set('active', 'false');

        router.push(`https://app.proclogic.be/search?${queryParams.toString()}`);
    };

    const handleClear = () => {
        setSearchTerm('');
        setSelectedRegion(null);
        setSelectedSector(null);
        setOnlyActive(true);
    };

    const hasFilters = searchTerm || selectedRegion || selectedSector || !onlyActive;

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Searchbar
                    type="search"
                    placeholder={props.searchTerm || "Zoek aanbestedingen"}
                    readOnly
                    className="transition-all hover:border-indigo-300 focus:border-indigo-400 cursor-pointer dark:hover:border-indigo-700 dark:focus:border-indigo-600"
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
                        <DialogTitle className="text-2xl text-gray-700 dark:text-gray-400 font-semibold flex items-center gap-2">
                            Zoek aanbestedingen
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-5 mt-6">
                        <div className="space-y-1">
                            <Label htmlFor="search-term" className="font-medium block mb-2 pl-1 flex items-center gap-2">
                                <RiSearchLine className="size-4 text-indigo-600 dark:text-indigo-400" />
                                Zoekterm <span className="text-sm font-normal text-gray-500">(optioneel)</span>
                            </Label>
                            <Input
                                type="text"
                                id="search-term"
                                name="search-term"
                                placeholder="Vul een zoekterm in of laat leeg"
                                className="w-full transition-all focus:border-indigo-400 focus:ring-indigo-300 dark:focus:border-indigo-600 dark:focus:ring-indigo-800"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="space-y-1">
                            <Label htmlFor="region" className="font-medium block mb-2 pl-1 flex items-center gap-2">
                                <RiMapPinLine className="size-4 text-indigo-600 dark:text-indigo-400" />
                                Regio <span className="text-sm font-normal text-gray-500">(optioneel)</span>
                            </Label>
                            <Select value={selectedRegion || 'all-regions'} onValueChange={(value) => setSelectedRegion(value === 'all-regions' ? null : value)}>
                                <SelectTrigger className="w-full focus:ring-indigo-300 dark:focus:ring-indigo-800">
                                    {selectedRegion || "Selecteer een regio"}
                                </SelectTrigger>
                                <SelectContent className="max-h-64">
                                    <div className="p-1 sticky top-0 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 mb-1">
                                        <SelectItem value="all-regions">Alle regio's</SelectItem>
                                    </div>
                                    {REGIONS.map(region => (
                                        <SelectItem key={region} value={region}>{region}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-1">
                            <Label htmlFor="sector" className="font-medium block mb-2 pl-1 flex items-center gap-2">
                                <RiBuildingLine className="size-4 text-indigo-600 dark:text-indigo-400" />
                                Sector <span className="text-sm font-normal text-gray-500">(optioneel)</span>
                            </Label>
                            <Select value={selectedSector || 'all-sectors'} onValueChange={(value) => setSelectedSector(value === 'all-sectors' ? null : value)}>
                                <SelectTrigger className="w-full focus:ring-indigo-300 dark:focus:ring-indigo-800">
                                    {selectedSector || "Selecteer een sector"}
                                </SelectTrigger>
                                <SelectContent>
                                    <div className="p-1 sticky top-0 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 mb-1">
                                        <SelectItem value="all-sectors">Alle sectoren</SelectItem>
                                    </div>
                                    {SECTORS.map(sector => (
                                        <SelectItem key={sector} value={sector}>{sector}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="mt-6 border-t border-gray-100 dark:border-gray-800 pt-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <Switch
                                    id="enable-private-workspace"
                                    aria-describedby="enable-description"
                                    name="enable-private-workspace"
                                    checked={onlyActive}
                                    onCheckedChange={setOnlyActive}
                                    className="data-[state=checked]:bg-indigo-600 dark:data-[state=checked]:bg-indigo-500"
                                />
                                <Label
                                    htmlFor="enable-private-workspace"
                                    className="font-medium flex items-center gap-2"
                                >
                                    <RiFilter2Line className="size-4 text-indigo-600 dark:text-indigo-400" />
                                    Enkel actieve aanbestedingen
                                </Label>
                            </div>

                            {hasFilters && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    className="text-sm text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400"
                                    onClick={handleClear}
                                >
                                    Alles wissen
                                </Button>
                            )}
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                        <DialogClose asChild>
                            <Button
                                type="button"
                                variant="secondary"
                                className="w-full sm:w-1/3 border-gray-200 dark:border-gray-700 dark:text-gray-300"
                            >
                                Annuleren
                            </Button>
                        </DialogClose>
                        <Button
                            type="submit"
                            className="w-full sm:w-2/3 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700 group"
                        >
                            Zoek nu
                            <RiArrowRightLine className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </div>

                    <div className="mt-4 text-center text-xs text-gray-500 dark:text-gray-400">
                        Doorzoek meer dan 1000+ actieve aanbestedingen in België
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}