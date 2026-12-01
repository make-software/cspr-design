import { default as React } from 'react';
import { BaseProps } from '../../types';
export type MultiSelectDropdownValue = {
    label: string;
    chipLabel?: string;
    value: any;
};
export type MultiSelectDropdownEventValue = {
    target: {
        name?: string;
        value: MultiSelectDropdownValue | null;
    };
};
export interface MultiSelectInputProps extends BaseProps {
    value?: MultiSelectDropdownValue[];
    items: MultiSelectDropdownValue[];
    label?: string | React.ReactElement;
    placeholder?: string;
    disabled?: boolean;
    onAddItem?: (ev: MultiSelectDropdownEventValue) => void;
    onSelectItem?: (ev: MultiSelectDropdownEventValue) => void;
    onRemoveItem?: (ev: MultiSelectDropdownEventValue) => void;
    onChangeInput?: (value: string) => void;
}
/** @deprecated use the new MultiselectDropdown component instead. */
export declare function MultiSelectInput(props: MultiSelectInputProps): React.JSX.Element;
export default MultiSelectInput;
//# sourceMappingURL=multiselect-input.d.ts.map