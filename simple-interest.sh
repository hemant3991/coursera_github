#!/bin/bash

# Simple Interest Calculator Script
# This script calculates simple interest based on principal, rate, and time

echo "Simple Interest Calculator"
echo "========================="

# Function to validate numeric input
validate_input() {
    local input=$1
    local description=$2
    
    # Check if input is a valid number
    if ! [[ "$input" =~ ^[0-9]+\.?[0-9]*$ ]]; then
        echo "Error: $description must be a positive number."
        return 1
    fi
    
    # Check if input is positive
    if (( $(echo "$input < 0" | bc -l) )); then
        echo "Error: $description cannot be negative."
        return 1
    fi
    
    return 0
}

# Get user input
read -p "Enter principal amount: " principal
read -p "Enter annual interest rate (as percentage, e.g., 5 for 5%): " rate
read -p "Enter time period (in years): " time

# Validate inputs
if ! validate_input "$principal" "Principal amount"; then
    exit 1
fi

if ! validate_input "$rate" "Interest rate"; then
    exit 1
fi

if ! validate_input "$time" "Time period"; then
    exit 1
fi

# Convert rate from percentage to decimal
rate_decimal=$(echo "scale=4; $rate / 100" | bc)

# Calculate simple interest: SI = P * R * T
simple_interest=$(echo "scale=2; $principal * $rate_decimal * $time" | bc)

# Calculate total amount: A = P + SI
total_amount=$(echo "scale=2; $principal + $simple_interest" | bc)

# Display results
echo ""
echo "Calculation Results:"
echo "===================="
echo "Principal Amount: $principal"
echo "Interest Rate: $rate% per annum"
echo "Time Period: $time years"
echo "Simple Interest: $simple_interest"
echo "Total Amount: $total_amount"
echo ""

# Additional information
echo "Formula Used:"
echo "Simple Interest = Principal × Rate × Time"
echo "Total Amount = Principal + Simple Interest"
echo ""

# Example calculation for reference
echo "Example:"
echo "If you invest $1000 at 5% interest for 2 years:"
example_si=$(echo "scale=2; 1000 * 0.05 * 2" | bc)
example_total=$(echo "scale=2; 1000 + $example_si" | bc)
echo "Simple Interest = $example_si"
echo "Total Amount = $example_total"
