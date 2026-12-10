import React from 'react';
import {
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

// Minimal in-repo replacement for react-native-modal-dropdown@0.7.0,
// which cannot bundle on modern React Native: it depends on
// deprecated-react-native-listview, which imports RN internals
// (react-native/Libraries/Components/ScrollResponder) removed in
// RN 0.7x+. Implements the subset of the dropdown API this app uses:
// options, defaultValue, style, textStyle, dropdownTextStyle, onSelect.
export default class ModalDropdown extends React.Component {
    state = {
        showDropdown: false,
        selectedIndex: -1,
    };

    select = (index) => {
        this.setState({ showDropdown: false, selectedIndex: index });
        if (this.props.onSelect) {
            this.props.onSelect(index, this.props.options[index]);
        }
    };

    render() {
        const { options, defaultValue, style, textStyle, dropdownTextStyle } = this.props;
        const { showDropdown, selectedIndex } = this.state;
        const label = selectedIndex >= 0 ? String(options[selectedIndex]) : defaultValue;

        return (
            <View>
                <TouchableOpacity style={style} onPress={() => this.setState({ showDropdown: true })}>
                    <Text style={textStyle}>{label}</Text>
                </TouchableOpacity>
                <Modal
                    visible={showDropdown}
                    transparent
                    animationType="fade"
                    onRequestClose={() => this.setState({ showDropdown: false })}
                >
                    <TouchableOpacity
                        style={styles.overlay}
                        activeOpacity={1}
                        onPress={() => this.setState({ showDropdown: false })}
                    >
                        <View style={styles.dropdown}>
                            <FlatList
                                data={options}
                                keyExtractor={(item, index) => String(index)}
                                renderItem={({ item, index }) => (
                                    <TouchableOpacity
                                        style={styles.row}
                                        onPress={() => this.select(index)}
                                    >
                                        <Text style={dropdownTextStyle}>{String(item)}</Text>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    </TouchableOpacity>
                </Modal>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    dropdown: {
        backgroundColor: '#fff',
        borderRadius: 5,
        minWidth: 200,
        maxHeight: 300,
        paddingVertical: 5,
    },
    row: {
        paddingHorizontal: 15,
        paddingVertical: 10,
    },
});
