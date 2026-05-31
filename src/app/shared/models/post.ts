export interface Ipost {
    id: string;
    title: string;
    content: string;
}
export interface IpostRes {
    msg : string;
    data : Ipost
}