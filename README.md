# Angular 21 Signal Forms Demo

A comprehensive demonstration of Angular 21's experimental Signal Forms API, showcasing various features and patterns for building reactive forms with signals.

## 🚀 Features

This demo includes three main sections:

### 1. Basic Weather Form
- Simple form with inline validation
- Signal-based form state management
- Real-time validation error display
- Simulated chat interface

### 2. Dynamic Array Form
- Multiple location inputs using `applyEach`
- Dynamic add/remove functionality
- Array-based validation
- Form state debugging panel

### 3. Custom Validation Form
- Complex custom validators
- Cross-field validation (password matching)
- Password strength indicator
- Custom error messages
- Range validation with min/max

## 📚 Key Concepts Demonstrated

- **Data Model as Source of Truth**: Forms reflect signal state
- **Type-Safe Forms**: Full TypeScript inference
- **Inline Validation**: Using built-in validators
- **Custom Validators**: Creating custom validation logic
- **Cross-Field Validation**: Validating relationships between fields
- **Dynamic Arrays**: Working with array fields using `applyEach`
- **Form State Signals**: Accessing valid, dirty, touched, etc.

## 🛠️ Technologies

- **Angular 21.0.0-rc.0**: Using the latest pre-release with Signal Forms
- **TypeScript**: For type-safe development
- **Signal Forms API**: Experimental forms package

## 📖 Based On

This demo is based on the comprehensive article:
[Mastering Angular 21 Signal Forms: A Deep Dive into the Experimental API](https://www.codigotipado.com/p/mastering-angular-21-signal-forms)

## ⚠️ Important Note

Signal Forms is currently **experimental** in Angular 21. The API may change before it becomes stable. This demo uses patterns from the latest Angular 21 pre-release.

### Key API Changes

- The `Control` directive has been renamed to `Field` in Angular 21+ (next.8)
- Use `[field]="formField"` instead of `[control]="formField"`

## 🏃 Running the Demo

```bash
# Install dependencies
npm install

# Start development server
npm start

# Open browser to http://localhost:4200
```

## 📝 Code Highlights

### Basic Form Creation

```typescript
const userData = signal({ name: '', email: '' });

const userForm = form(userData, (path) => {
  required(path.name, { message: 'Name is required' });
  email(path.email, { message: 'Invalid email' });
});
```

### Dynamic Arrays

```typescript
const data = signal({ locations: [{ city: '', country: '' }] });

const locationForm = form(data, (path) => {
  applyEach(path.locations, (location) => {
    required(location.city);
    required(location.country);
  });
});
```

### Custom Validation

```typescript
validate(path.username, (ctx) => {
  if (ctx.value().includes(' ')) {
    return customError({
      kind: 'no_spaces',
      message: 'Username cannot contain spaces'
    });
  }
  return null;
});
```

## 🎯 Learning Objectives

After exploring this demo, you'll understand:

1. How Signal Forms simplify reactive form management
2. The advantages over traditional reactive forms
3. Various validation strategies and patterns
4. Working with dynamic form arrays
5. Creating reusable validation logic

## 📄 License

This demo is created for educational purposes. Feel free to use and modify as needed.

## 🙏 Credits

- Article by [Amos Isaila](https://www.codigotipado.com/)
- Angular Team for the Signal Forms API
