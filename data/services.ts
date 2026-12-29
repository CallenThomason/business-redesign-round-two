import {serviceDef} from "@/types/serviceType";
export const services: serviceDef[] = [
    {id: 1, title: "Windshield Replacement", insurance: true, 
        text: "Full windshield replacement for cars, trucks and SUVs, done in your driveway or at work.",
        bestFor: "Cracks longer than a dollar bill"
    },
     {id: 2, title: "Chip & Crack Repair", insurance: true, 
        text: "Stop a chip before it spreads. Often $0 to you when it goes through insurance.",
        bestFor: "Chips smaller than a quarter"
    },
     {id: 3, title: "Side & Rear Glass", insurance: true, 
        text: "Broken into? We replace door and back glass, often by the next morning.",
        bestFor: "Break-ins and shattered windows"
    },
     {id: 4, title: "Farm & Heavy Equipment", insurance: false, 
        text: "Tractors, combines and loaders. We come out to the field or the yard.",
        bestFor: "Farm and construction equipment"
    },
     {id: 5, title: "Fleet Service", insurance: false, 
        text: "Keep company trucks working with scheduled glass work for the whole fleet.",
        bestFor: "Businesses and diesel fleets"
    },
     {id: 6, title: "Custom-Cut Glass", insurance: false, 
        text: "Glass cut to fit, from classic cars to Cat loaders and everything in between.",
        bestFor: "Classics and hard-to-find parts"
    }
]; 