// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

contract HelloBlockchain {
    string public message = "Hello, Blockchain!";

    function setMessage(string calldata newMessage) public {
        message = newMessage;
    }
}
