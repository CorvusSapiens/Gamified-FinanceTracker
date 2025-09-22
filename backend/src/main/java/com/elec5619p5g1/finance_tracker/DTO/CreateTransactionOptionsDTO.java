package com.elec5619p5g1.finance_tracker.DTO;

import java.util.List;
import java.util.Optional;

public class CreateTransactionOptionsDTO {
    List<GeneralInfoDTO> AccountOptions;
    List<GeneralInfoDTO> CurrencyOptions;
    List<GeneralInfoDTO> ExpenseCategoryOptions;
    List<GeneralInfoDTO> IncomeCategoryOptions;
    List<LedgerInfoDTO> LedgerOptions;

    public CreateTransactionOptionsDTO() {
    }

    public void addOptions(OptionsType type, String idValue, String displayLabel){
        List list;
        switch (type){
            case Account:
                list = AccountOptions;
                break;
            case Currency:
                list = CurrencyOptions;
                break;
            case ExpenseCategory:
                list = ExpenseCategoryOptions;
                break;
            case IncomeCategory:
                list = IncomeCategoryOptions;
                break;
            case Ledger:
                throw new IllegalArgumentException("Ledger List needs more parameters");
            default:
                throw new IllegalArgumentException("Unknown option type");
        }

        GeneralInfoDTO dto = new GeneralInfoDTO(idValue, displayLabel);
        list.add(dto);
    }

    public void addOptions(OptionsType type, String idValue, String displayLabel, String ledgerType){
        if(type != OptionsType.Ledger){
            throw new IllegalArgumentException("Options other than Ledger should not use this method. ");
        }

        LedgerInfoDTO dto = new LedgerInfoDTO(idValue, displayLabel, ledgerType);
        LedgerOptions.add(dto);
    }

    public enum OptionsType {
        Account,
        Currency,
        ExpenseCategory,
        IncomeCategory,
        Ledger
    }

    class LedgerInfoDTO {
        String value; // Id
        String label; // Name
        String type; // Type

        public LedgerInfoDTO(String value, String label, String type) {
            this.value = value;
            this.label = label;
            this.type = type;
        }
    }

    class GeneralInfoDTO {
        String value;
        String label;

        public GeneralInfoDTO(String value, String label) {
            this.value = value;
            this.label = label;
        }
    }
}
