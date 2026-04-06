import { TouchableOpacity, Text, View, ActivityIndicator, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

export const Button = ({ title, onPress, loading, variant = 'primary', className = '' }) => {
  const baseStyles = 'py-4 px-6 rounded-2xl flex-row items-center justify-center';
  const variantStyles = {
    primary: 'bg-primary',
    secondary: 'bg-surface border border-slate-200',
    danger: 'bg-rose-500',
    ghost: 'bg-transparent',
  };

  const textStyles = 'text-white font-semibold text-base';

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      disabled={!!loading}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {loading ? (
        <ActivityIndicator color="#fff" size="small" />
      ) : (
        <Text className={textStyles}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export const Input = ({ label, placeholder, value, onChangeText, keyboardType = 'default', error, className = '', secureTextEntry = false }) => {
  return (
    <View className={`mb-5 ${className}`}>
      {label && <Text className="text-txt-muted text-sm font-medium mb-2 pl-1">{label}</Text>}
      <View className={`bg-surface border ${error ? 'border-rose-500' : 'border-slate-100'} rounded-2xl px-4 py-1`}>
        <TextInput
          className="text-txt text-base h-12"
          placeholder={placeholder}
          placeholderTextColor="#64748b"
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>
      {error && <Text className="text-rose-500 text-xs mt-1 ml-1 font-medium">{error}</Text>}
    </View>
  );
};
