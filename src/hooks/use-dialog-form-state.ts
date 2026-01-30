import { useEffect } from "react";
import type { FieldValues, UseFormReturn } from "react-hook-form";
import { useDialogStore } from "@/dialogs/store";

/**
 * Hook to sync form dirty state with dialog store for back button handling
 * Use this in any dialog that contains a form to enable unsaved changes detection
 */
export function useDialogFormState<T extends FieldValues>(form: UseFormReturn<T>) {
	const setHasUnsavedChanges = useDialogStore((state) => state.setHasUnsavedChanges);

	useEffect(() => {
		setHasUnsavedChanges(form.formState.isDirty);
	}, [form.formState.isDirty, setHasUnsavedChanges]);
}

