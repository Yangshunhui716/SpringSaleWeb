/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.dth.service;

import com.dth.pojo.CartItem;
import java.util.List;

/**
 *
 * @author admin
 */
public interface ReceiptService {
    void addReceipt(List<CartItem> carts);
}
