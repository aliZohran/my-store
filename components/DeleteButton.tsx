"use client";

type DeleteButtonProps = {
  productId: string;
};

export default function DeleteProductButton({
  productId,
}: DeleteButtonProps) {

  async function handleDelete() {

    const confirmed = confirm(
      "Delete this product?"
    );

    if (!confirmed) return;

    try {

      const response = await fetch(
        `/admin/products/${productId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to delete"
        );
      }

      // Refresh page
      window.location.reload();

    } catch (error) {

      console.error(error);

      alert(
        "Something went wrong."
      );
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="
        px-3 py-1.5 rounded-lg
        bg-red-500 text-white
        hover:opacity-90
        transition
      "
    >
      Delete
    </button>
  );
}