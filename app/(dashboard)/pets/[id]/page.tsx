import { MOCK_PETS } from "@/lib/constants";

export function generateStaticParams() {
  return MOCK_PETS.map((pet) => ({
    id: pet.id,
  }));
}

export default function PetProfilePage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <span className="text-4xl">🐶</span>
        <h2 className="text-xl font-bold mt-4">Pet Profile</h2>
        <p className="text-sm text-muted-foreground mt-1">Coming soon</p>
      </div>
    </div>
  );
}
