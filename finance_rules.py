"""
Simple rule-based response logic for Personal Finance Helper.
This is beginner friendly: no AI model is used, only keyword matching.
"""

RESPONSES = [
    {
        "keywords": ["budget", "spending plan", "monthly plan", "expense plan"],
        "title": "Budget Help",
        "emoji": "🧾",
        "response": "A simple budget starts by separating your money into needs, wants, savings, and debt payments. First list your income, then list fixed costs like rent and bills, then variable costs like food and transport. After that, decide how much you can save before spending on wants."
    },
    {
        "keywords": ["save", "saving", "savings", "money left"],
        "title": "Savings Help",
        "emoji": "💰",
        "response": "Start small and make saving automatic. Even saving 5% to 10% of your income is a good beginning. Try to move savings first, then spend what remains, instead of waiting to save whatever is left at the end."
    },
    {
        "keywords": ["debt", "loan", "credit card", "borrow", "owed"],
        "title": "Debt Help",
        "emoji": "💳",
        "response": "For debt, list each loan with its balance, interest rate, and monthly payment. Pay at least the minimum on all debts, then focus extra money on either the highest-interest debt first or the smallest balance first to build motivation."
    },
    {
        "keywords": ["emergency", "urgent money", "backup", "unexpected"],
        "title": "Emergency Fund",
        "emoji": "🛟",
        "response": "An emergency fund is money kept aside for unexpected situations like medical costs, job loss, or repairs. A beginner target is one month of essential expenses. Later, try building toward three to six months."
    },
    {
        "keywords": ["invest", "investment", "stocks", "crypto", "trading"],
        "title": "Investment Basics",
        "emoji": "📈",
        "response": "Before investing, make sure you understand risk, have basic savings, and avoid using money you need soon. For beginners, it is safer to learn about diversification, long-term investing, and avoiding emotional decisions. This app gives educational guidance only, not professional financial advice."
    },
    {
        "keywords": ["salary", "income", "allowance", "earn", "earning"],
        "title": "Income Planning",
        "emoji": "🧮",
        "response": "When income comes in, divide it before spending. A simple structure is: essential expenses first, savings second, debt payments third, and lifestyle spending last. This helps you avoid wondering where the money disappeared."
    },
    {
        "keywords": ["food", "transport", "rent", "bill", "bills", "subscription", "subscriptions"],
        "title": "Expense Control",
        "emoji": "📋",
        "response": "Expenses become easier to control when you group them. Keep fixed expenses separate from flexible expenses. Fixed expenses are things like rent and bills. Flexible expenses are food, transport, shopping, and subscriptions. Flexible expenses are usually where you can save first."
    },
    {
        "keywords": ["student", "university", "campus", "college"],
        "title": "Student Finance",
        "emoji": "🎓",
        "response": "As a student, focus on tracking daily spending, reducing unnecessary subscriptions, planning food and transport costs, and saving a small emergency amount. The goal is not to be perfect, but to become aware of your habits."
    },
    {
        "keywords": ["goal", "target", "buy", "phone", "laptop", "trip"],
        "title": "Goal Planning",
        "emoji": "🎯",
        "response": "To reach a money goal, write the target amount and deadline. Then divide the total amount by the number of months or weeks left. That gives you the amount you need to save regularly."
    },
    {
        "keywords": ["hi", "hello", "hey"],
        "title": "Greeting",
        "emoji": "👋",
        "response": "Hey! I can help you understand budgeting, saving, debt, emergency funds, and basic money planning. You can also use the budget analyzer to check your monthly spending."
    }
]

DEFAULT_RESPONSE = {
    "title": "General Finance Tip",
    "emoji": "💡",
    "response": "I can help with budgeting, savings, debt, emergency funds, and spending control. Try asking something like: How can I save money? or Help me make a monthly budget."
}


def get_finance_response(message: str) -> dict:
    """Return a finance response based on simple keyword matching."""
    text = message.lower().strip()

    for item in RESPONSES:
        for keyword in item["keywords"]:
            if keyword in text:
                return item

    return DEFAULT_RESPONSE


def analyze_budget(data: dict) -> dict:
    """Analyze simple monthly budget values sent from the frontend."""
    income = float(data.get("income") or 0)
    rent = float(data.get("rent") or 0)
    food = float(data.get("food") or 0)
    transport = float(data.get("transport") or 0)
    subscriptions = float(data.get("subscriptions") or 0)
    other = float(data.get("other") or 0)
    savings_goal = float(data.get("savings_goal") or 0)

    total_expenses = rent + food + transport + subscriptions + other
    balance = income - total_expenses
    savings_rate = (balance / income * 100) if income > 0 else 0

    tips = []

    if income <= 0:
        tips.append("Add your monthly income first so the app can calculate your budget correctly.")
    else:
        if balance < 0:
            tips.append("Your expenses are higher than your income. Start by reducing flexible spending like subscriptions, food outside, shopping, or transport extras.")
        elif savings_rate < 10:
            tips.append("Your savings rate is below 10%. Try to cut small recurring expenses and save before spending on wants.")
        elif savings_rate < 20:
            tips.append("You are saving some money. A good next target is saving around 20% if possible.")
        else:
            tips.append("Great! Your balance shows strong saving potential. Consider building an emergency fund and planning long-term goals.")

        if subscriptions > income * 0.08:
            tips.append("Subscriptions look a little high compared to your income. Review unused plans or services.")
        if food > income * 0.35:
            tips.append("Food spending is taking a large part of your income. Meal planning may help reduce this.")
        if savings_goal > 0 and balance < savings_goal:
            tips.append("Your remaining balance is lower than your savings goal. Reduce expenses or extend the timeline for the goal.")
        if savings_goal > 0 and balance >= savings_goal:
            tips.append("Your savings goal is reachable with this budget if you stay consistent.")

    return {
        "income": round(income, 2),
        "total_expenses": round(total_expenses, 2),
        "balance": round(balance, 2),
        "savings_rate": round(savings_rate, 1),
        "tips": tips
    }
