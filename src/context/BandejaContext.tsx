import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type BandejaContextType = {
    isSelected: "Bandeja" | "Eliminados"
    setIsSelected: React.Dispatch<React.SetStateAction<"Bandeja" | "Eliminados">>
}

interface MyComponentProps {
    children: ReactNode;
}

type IsSelected = "Bandeja" | "Eliminados"

export const BandejaContext = createContext<BandejaContextType | undefined>(undefined)

export const useBandeja = () => {
    const context = useContext(BandejaContext);
    if (!context) {
        throw new Error("useBandeja debe usarse dentro de un BandejaProvider");
    }
    return context;
};

export const BandejaProvider = ({ children }: MyComponentProps) => {

    const [isSelected, setIsSelected] = useState<IsSelected>("Bandeja");

    useEffect(() => {
        const isSelectedStore: IsSelected = localStorage.getItem("isSelected") as IsSelected
        setIsSelected(isSelectedStore)
    }, [])


    return (
        <BandejaContext.Provider value={{ isSelected, setIsSelected }}>
            {children}
        </BandejaContext.Provider>
    )
}