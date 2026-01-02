import { TopicoInterface } from "./topico.interface";

export interface ListTopicoDto {
    totalPages: number;
    totalElements: number;
    numberOfElements: number;
    first: boolean;
    last: boolean;
    size: number;
    content: TopicoInterface[];
    number: number;
    sort: Sort;
    pageable: Pageable;
    empty: boolean;
}

export interface Pageable {
    pageNumber: number;
    pageSize: number;
    sort: Sort;
    offset: number;
    paged: boolean;
    unpaged: boolean;
}

export interface Sort {
    empty: boolean;
    sorted: boolean;
    unsorted: boolean;
}
