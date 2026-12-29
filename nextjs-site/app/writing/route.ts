import { redirect } from "next/navigation";
import { getPieces } from "@/lib/writing";

// There is no index of writing on purpose. /writing washes you up on a piece.
export const dynamic = "force-dynamic";

export function GET() {
  const pieces = getPieces();
  const piece = pieces[Math.floor(Math.random() * pieces.length)];
  redirect(piece ? `/writing/${piece.slug}` : "/");
}
