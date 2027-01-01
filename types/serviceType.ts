export interface serviceDef {
   id: number;
    title: string; 
    insurance: boolean; 
    text: string; 
    bestFor: string; 
}

export interface chooseDef{
    title: string; 
    text: string; 
}

export interface StepsDef{
    id: number; 
    title: string; 
    text: string; 
}

export interface ReviewDef{
    dark: boolean; 
    note: string; 
    text: string; 
    author: string; 
}